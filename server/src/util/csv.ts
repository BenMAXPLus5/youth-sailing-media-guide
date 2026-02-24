/** Simple CSV utilities — no external deps needed */

const ASSESSMENT_HEADERS = [
  'id',
  'createdAt',
  'sailorNickname',
  'ageRange',
  'scenarioId',
  'keyMessages',
  'brevity',
  'bridging',
  'accuracy',
  'respect',
  'safetyPrivacy',
  'totalScore',
  'notes',
] as const;

export interface AssessmentRow {
  id: string;
  createdAt: string;
  sailorNickname: string;
  ageRange: string;
  scenarioId: string | null;
  keyMessages: number;
  brevity: number;
  bridging: number;
  accuracy: number;
  respect: number;
  safetyPrivacy: number;
  totalScore: number;
  notes: string | null;
}

function escapeField(value: string | number | null | undefined): string {
  const str = value == null ? '' : String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function assessmentsToCsv(rows: AssessmentRow[]): string {
  const header = ASSESSMENT_HEADERS.join(',');
  const lines = rows.map((row) =>
    ASSESSMENT_HEADERS.map((h) => escapeField(row[h as keyof AssessmentRow])).join(',')
  );
  return [header, ...lines].join('\n');
}

function parseLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        fields.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
  }
  fields.push(current);
  return fields;
}

export function csvToAssessments(csv: string): Partial<AssessmentRow>[] {
  const lines = csv.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];

  const headers = parseLine(lines[0]);
  return lines.slice(1).map((line) => {
    const fields = parseLine(line);
    const row: Record<string, string> = {};
    headers.forEach((h, i) => {
      row[h.trim()] = fields[i]?.trim() ?? '';
    });
    return row as unknown as Partial<AssessmentRow>;
  });
}
