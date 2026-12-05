import { describe, expect, it } from 'vitest';
import { parseIsoDateParts } from './parse-iso-date-parts.js';

describe('parseIsoDateParts', () => {
  it('splits a full date into year, month and day numbers', () => {
    expect(parseIsoDateParts('2024-03-09')).toEqual([2024, 3, 9]);
  });

  it('returns NaN for the parts a partial date lacks', () => {
    const [year, month, day] = parseIsoDateParts('2024-03');
    expect(year).toBe(2024);
    expect(month).toBe(3);
    expect(Number.isNaN(day)).toBe(true);
  });

  it('returns NaN for month and day when the input is empty', () => {
    const [, month, day] = parseIsoDateParts('');
    expect(Number.isNaN(month)).toBe(true);
    expect(Number.isNaN(day)).toBe(true);
  });
});
