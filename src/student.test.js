import { describe, expect, it } from 'vitest';
import { validateStudentName } from './student.js';

describe('validateStudentName (unit tests)', () => {
  it('accepts a normal name', () => {
    expect(validateStudentName('Umar')).toBe(true);
  });

  it('rejects a name that is too short', () => {
    expect(validateStudentName('A')).toBe(false);
  });

  it('rejects an empty or whitespace-only name', () => {
    expect(validateStudentName('   ')).toBe(false);
    expect(validateStudentName('')).toBe(false);
  });

  it('rejects values that are not strings', () => {
    expect(validateStudentName(null)).toBe(false);
  });
});
