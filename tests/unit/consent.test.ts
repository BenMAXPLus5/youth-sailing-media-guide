import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock localStorage
const store: Record<string, string> = {};
const localStorageMock = {
  getItem: vi.fn((key: string) => store[key] || null),
  setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
  removeItem: vi.fn((key: string) => { delete store[key]; }),
  clear: vi.fn(() => { Object.keys(store).forEach(k => delete store[k]); }),
  length: 0,
  key: vi.fn(),
};

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock });

import { getConsent, setConsent, revokeAllConsent } from '../../src/lib/consent';

describe('consent', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it('returns default consent state', () => {
    const state = getConsent();
    expect(state.recording).toBe(false);
    expect(state.upload).toBe(false);
    expect(state.ageConfirmed).toBeNull();
  });

  it('sets recording consent', () => {
    const updated = setConsent('recording', true);
    expect(updated.recording).toBe(true);
    expect(updated.timestamp).toBeTruthy();
  });

  it('sets upload consent', () => {
    const updated = setConsent('upload', true);
    expect(updated.upload).toBe(true);
  });

  it('revokes all consent', () => {
    setConsent('recording', true);
    revokeAllConsent();
    const state = getConsent();
    expect(state.recording).toBe(false);
  });
});
