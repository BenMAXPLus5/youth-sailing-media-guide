import fs from 'fs';
import path from 'path';

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.env.DATA_DIR || './data', 'uploads');

// Ensure upload directory exists
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

export function saveFile(filename: string, buffer: Buffer): string {
  const filePath = path.join(UPLOAD_DIR, filename);
  fs.writeFileSync(filePath, buffer);
  return filePath;
}

export function deleteFile(filename: string): boolean {
  const filePath = path.join(UPLOAD_DIR, filename);
  try {
    fs.unlinkSync(filePath);
    return true;
  } catch {
    return false;
  }
}

export function fileExists(filename: string): boolean {
  return fs.existsSync(path.join(UPLOAD_DIR, filename));
}
