import Database, { type Database as DatabaseType } from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DATA_DIR = process.env.DATA_DIR || './data';
const SQLITE_PATH = process.env.SQLITE_PATH || path.join(DATA_DIR, 'assessments.sqlite');

// Ensure data directory exists
fs.mkdirSync(path.dirname(SQLITE_PATH), { recursive: true });

const db: DatabaseType = new Database(SQLITE_PATH);

// Enable WAL mode for better concurrent performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS assessments (
    id TEXT PRIMARY KEY,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    sailorNickname TEXT DEFAULT 'Sailor',
    ageRange TEXT CHECK(ageRange IN ('12-13', '14-15', '16-18', 'prefer-not-say')) DEFAULT 'prefer-not-say',
    scenarioId TEXT,
    keyMessages INTEGER CHECK(keyMessages BETWEEN 1 AND 4) NOT NULL,
    brevity INTEGER CHECK(brevity BETWEEN 1 AND 4) NOT NULL,
    bridging INTEGER CHECK(bridging BETWEEN 1 AND 4) NOT NULL,
    accuracy INTEGER CHECK(accuracy BETWEEN 1 AND 4) NOT NULL,
    respect INTEGER CHECK(respect BETWEEN 1 AND 4) NOT NULL,
    safetyPrivacy INTEGER CHECK(safetyPrivacy BETWEEN 1 AND 4) NOT NULL,
    totalScore INTEGER GENERATED ALWAYS AS (keyMessages + brevity + bridging + accuracy + respect + safetyPrivacy) STORED,
    notes TEXT
  );

  CREATE TABLE IF NOT EXISTS recordings (
    id TEXT PRIMARY KEY,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    localOnly INTEGER NOT NULL DEFAULT 1,
    storage TEXT CHECK(storage IN ('volume', 'bucket')) DEFAULT 'volume',
    filename TEXT NOT NULL,
    mimeType TEXT NOT NULL,
    sizeBytes INTEGER NOT NULL,
    retentionDaysApplied INTEGER NOT NULL DEFAULT 30
  );
`);

export default db;
