/** Consent state management using localStorage */

export interface ConsentState {
  recording: boolean;
  upload: boolean;
  ageConfirmed: 'under13' | '13plus' | null;
  parentConfirmed: boolean;
  timestamp: string | null;
}

const STORAGE_KEY = 'ysmg_consent';

const DEFAULT_STATE: ConsentState = {
  recording: false,
  upload: false,
  ageConfirmed: null,
  parentConfirmed: false,
  timestamp: null,
};

export function getConsent(): ConsentState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...DEFAULT_STATE, ...JSON.parse(stored) };
    }
  } catch {
    // Ignore parse errors
  }
  return { ...DEFAULT_STATE };
}

export function setConsent(feature: 'recording' | 'upload', value: boolean): ConsentState {
  const current = getConsent();
  const updated: ConsentState = {
    ...current,
    [feature]: value,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function revokeAllConsent(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function clearAllLocalData(): void {
  // Remove consent
  localStorage.removeItem(STORAGE_KEY);
  // Remove preferences
  localStorage.removeItem('darkMode');
  localStorage.removeItem('reducedMotion');
  localStorage.removeItem('textScale');
  // Clear IndexedDB if used
  if ('indexedDB' in window) {
    indexedDB.databases?.().then((dbs) => {
      dbs.forEach((db) => {
        if (db.name) indexedDB.deleteDatabase(db.name);
      });
    });
  }
}
