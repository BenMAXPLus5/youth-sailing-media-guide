import { describe, it, expect } from 'vitest';

function escapeField(value: string | number | null | undefined): string {
  const str = value == null ? '' : String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

describe('csv utilities', () => {
  it('escapes fields with commas', () => {
    expect(escapeField('hello, world')).toBe('"hello, world"');
  });

  it('escapes fields with quotes', () => {
    expect(escapeField('say "hello"')).toBe('"say ""hello"""');
  });

  it('handles null values', () => {
    expect(escapeField(null)).toBe('');
    expect(escapeField(undefined)).toBe('');
  });

  it('handles numbers', () => {
    expect(escapeField(42)).toBe('42');
  });

  it('does not escape simple strings', () => {
    expect(escapeField('hello')).toBe('hello');
  });
});
