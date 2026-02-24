import { Router, type Request, type Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer';
import path from 'path';
import db from '../db.js';
import { validateMimeType, validateFileSize } from '../util/validate.js';
import { saveFile, deleteFile } from '../storage/fileStore.js';
import { isBucketEnabled, uploadToBucket, deleteFromBucket } from '../storage/bucketStore.js';

const maxMb = Number(process.env.MAX_UPLOAD_MB) || 50;
const retentionDays = Number(process.env.RETENTION_DAYS) || 30;

// Multer stores in memory; we save to disk/bucket after validation
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxMb * 1024 * 1024 },
});

const router = Router();

// POST /api/recordings — upload a recording
router.post('/recordings', upload.single('file'), async (req: Request, res: Response) => {
  try {
    // Check consent token
    const consentToken = req.headers['x-consent-token'];
    if (!consentToken || consentToken !== 'confirmed') {
      res.status(403).json({ error: 'Consent required before uploading' });
      return;
    }

    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    if (!validateMimeType(file.mimetype)) {
      res.status(400).json({ error: 'Invalid file type. Only video/webm, audio/webm, and video/mp4 are allowed.' });
      return;
    }

    if (!validateFileSize(file.size)) {
      res.status(400).json({ error: `File too large. Maximum size is ${maxMb}MB.` });
      return;
    }

    const id = uuidv4();
    const ext = file.mimetype === 'video/mp4' ? '.mp4' : '.webm';
    const filename = `${id}${ext}`;
    const storageType = isBucketEnabled() ? 'bucket' : 'volume';

    // Save file
    if (storageType === 'bucket') {
      await uploadToBucket(filename, file.buffer, file.mimetype);
    } else {
      saveFile(filename, file.buffer);
    }

    // Save metadata
    db.prepare(
      `INSERT INTO recordings (id, localOnly, storage, filename, mimeType, sizeBytes, retentionDaysApplied)
       VALUES (?, 0, ?, ?, ?, ?, ?)`
    ).run(id, storageType, filename, file.mimetype, file.size, retentionDays);

    res.status(201).json({
      id,
      storage: storageType,
      filename,
      mimeType: file.mimetype,
      sizeBytes: file.size,
      retentionDays,
    });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// GET /api/recordings — list metadata (no PII)
router.get('/recordings', (_req: Request, res: Response) => {
  const rows = db
    .prepare('SELECT id, createdAt, storage, mimeType, sizeBytes, retentionDaysApplied FROM recordings ORDER BY createdAt DESC')
    .all();
  res.json({ data: rows });
});

// DELETE /api/recordings/:id
router.delete('/recordings/:id', async (req: Request, res: Response) => {
  const row = db.prepare('SELECT * FROM recordings WHERE id = ?').get(req.params.id) as
    | { id: string; filename: string; storage: string }
    | undefined;

  if (!row) {
    res.status(404).json({ error: 'Recording not found' });
    return;
  }

  // Delete file
  if (row.storage === 'bucket') {
    await deleteFromBucket(row.filename);
  } else {
    deleteFile(row.filename);
  }

  // Delete metadata
  db.prepare('DELETE FROM recordings WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

export default router;
