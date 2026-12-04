import { describe, expect, it } from 'vitest';
import { requireDefined } from './require-defined.js';

describe('requireDefined', () => {
  it('returns a present value, including falsy ones', () => {
    expect(requireDefined(0, 'zero')).toBe(0);
    expect(requireDefined('', 'empty string')).toBe('');
  });

  it('throws naming the missing value for null and undefined', () => {
    expect(() => requireDefined(null, 'the lead era')).toThrow('Expected the lead era to be defined');
    expect(() => { requireDefined(undefined, 'the lead era'); }).toThrow('Expected the lead era to be defined');
  });
});
