import { Router, type Request, type Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';
import {
  validateScore,
  validateAgeRange,
  sanitizeNickname,
  ValidationError,
} from '../util/validate.js';
import { assessmentsToCsv, csvToAssessments } from '../util/csv.js';

const router = Router();

// Optional coach PIN gate
function checkPin(req: Request, res: Response): boolean {
  const pin = process.env.COACH_DASHBOARD_PIN;
  if (!pin || pin === 'change_me') return true;
  const provided = req.headers['x-coach-pin'] as string;
  if (provided !== pin) {
    res.status(401).json({ error: 'Invalid coach PIN' });
    return false;
  }
  return true;
}

// GET /api/assessments — list with pagination
router.get('/assessments', (req: Request, res: Response) => {
  if (!checkPin(req, res)) return;

  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
  const offset = (page - 1) * limit;

  const countRow = db.prepare('SELECT COUNT(*) as total FROM assessments').get() as {
    total: number;
  };
  const rows = db
    .prepare('SELECT * FROM assessments ORDER BY createdAt DESC LIMIT ? OFFSET ?')
    .all(limit, offset);

  res.json({
    data: rows,
    page,
    limit,
    total: countRow.total,
    totalPages: Math.ceil(countRow.total / limit),
  });
});

// POST /api/assessments — create
router.post('/assessments', (req: Request, res: Response) => {
  try {
    const id = uuidv4();
    const body = req.body;
    const assessment = {
      id,
      sailorNickname: sanitizeNickname(body.sailorNickname),
      ageRange: validateAgeRange(body.ageRange),
      scenarioId: typeof body.scenarioId === 'string' ? body.scenarioId.slice(0, 50) : null,
      keyMessages: validateScore(body.keyMessages, 'keyMessages'),
      brevity: validateScore(body.brevity, 'brevity'),
      bridging: validateScore(body.bridging, 'bridging'),
      accuracy: validateScore(body.accuracy, 'accuracy'),
      respect: validateScore(body.respect, 'respect'),
      safetyPrivacy: validateScore(body.safetyPrivacy, 'safetyPrivacy'),
      notes: typeof body.notes === 'string' ? body.notes.slice(0, 500) : null,
    };

    db.prepare(
      `INSERT INTO assessments (id, sailorNickname, ageRange, scenarioId, keyMessages, brevity, bridging, accuracy, respect, safetyPrivacy, notes)
       VALUES (@id, @sailorNickname, @ageRange, @scenarioId, @keyMessages, @brevity, @bridging, @accuracy, @respect, @safetyPrivacy, @notes)`
    ).run(assessment);

    const row = db.prepare('SELECT * FROM assessments WHERE id = ?').get(id);
    res.status(201).json(row);
  } catch (err) {
    if (err instanceof ValidationError) {
      res.status(400).json({ error: err.message });
    } else {
      throw err;
    }
  }
});

// DELETE /api/assessments/:id
router.delete('/assessments/:id', (req: Request, res: Response) => {
  if (!checkPin(req, res)) return;

  const result = db.prepare('DELETE FROM assessments WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Assessment not found' });
  } else {
    res.json({ ok: true });
  }
});

// GET /api/assessments.csv — download CSV
router.get('/assessments.csv', (req: Request, res: Response) => {
  if (!checkPin(req, res)) return;

  const rows = db.prepare('SELECT * FROM assessments ORDER BY createdAt DESC').all();
  const csv = assessmentsToCsv(rows as any[]);

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="assessments.csv"');
  res.send(csv);
});

// POST /api/assessments/import — upload CSV
router.post('/assessments/import', (req: Request, res: Response) => {
  if (!checkPin(req, res)) return;

  try {
    const csvText = req.body?.csv;
    if (typeof csvText !== 'string') {
      res.status(400).json({ error: 'Missing csv field in body' });
      return;
    }

    const rows = csvToAssessments(csvText);
    let imported = 0;
    let errors: string[] = [];

    const insert = db.prepare(
      `INSERT OR IGNORE INTO assessments (id, sailorNickname, ageRange, scenarioId, keyMessages, brevity, bridging, accuracy, respect, safetyPrivacy, notes)
       VALUES (@id, @sailorNickname, @ageRange, @scenarioId, @keyMessages, @brevity, @bridging, @accuracy, @respect, @safetyPrivacy, @notes)`
    );

    const transaction = db.transaction(() => {
      for (const row of rows) {
        try {
          insert.run({
            id: row.id || uuidv4(),
            sailorNickname: sanitizeNickname(row.sailorNickname),
            ageRange: validateAgeRange(row.ageRange),
            scenarioId: row.scenarioId || null,
            keyMessages: validateScore(row.keyMessages, 'keyMessages'),
            brevity: validateScore(row.brevity, 'brevity'),
            bridging: validateScore(row.bridging, 'bridging'),
            accuracy: validateScore(row.accuracy, 'accuracy'),
            respect: validateScore(row.respect, 'respect'),
            safetyPrivacy: validateScore(row.safetyPrivacy, 'safetyPrivacy'),
            notes: row.notes || null,
          });
          imported++;
        } catch (err) {
          errors.push(`Row ${imported + errors.length + 1}: ${(err as Error).message}`);
        }
      }
    });

    transaction();
    res.json({ imported, errors, total: rows.length });
  } catch {
    res.status(400).json({ error: 'Invalid CSV data' });
  }
});

export default router;
