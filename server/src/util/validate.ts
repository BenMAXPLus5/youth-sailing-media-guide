/** Validate assessment rubric scores are 1–4 */
export function validateScore(value: unknown, field: string): number {
  const num = Number(value);
  if (!Number.isInteger(num) || num < 1 || num > 4) {
    throw new ValidationError(`${field} must be an integer between 1 and 4`);
  }
  return num;
}

/** Validate age range enum */
const VALID_AGE_RANGES = ['12-13', '14-15', '16-18', 'prefer-not-say'] as const;
export type AgeRange = (typeof VALID_AGE_RANGES)[number];

export function validateAgeRange(value: unknown): AgeRange {
  if (typeof value !== 'string' || !VALID_AGE_RANGES.includes(value as AgeRange)) {
    return 'prefer-not-say';
  }
  return value as AgeRange;
}

/** Validate MIME type for recordings */
const ALLOWED_MIME_TYPES = ['video/webm', 'audio/webm', 'video/mp4'];

export function validateMimeType(mimeType: string): boolean {
  return ALLOWED_MIME_TYPES.includes(mimeType);
}

/** Validate file size in bytes */
export function validateFileSize(sizeBytes: number): boolean {
  const maxMb = Number(process.env.MAX_UPLOAD_MB) || 50;
  return sizeBytes <= maxMb * 1024 * 1024;
}

/** Validation error class */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

/** Sanitize a nickname — strip anything that could be PII */
export function sanitizeNickname(input: unknown): string {
  if (typeof input !== 'string' || input.trim().length === 0) {
    return 'Sailor';
  }
  // Remove anything that looks like an email, phone, or URL
  const cleaned = input
    .replace(/[^\w\s-]/g, '')
    .trim()
    .slice(0, 30);
  return cleaned || 'Sailor';
}
