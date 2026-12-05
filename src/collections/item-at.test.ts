import { describe, expect, it } from 'vitest';
import { itemAt } from './item-at.js';

describe('itemAt', () => {
  it('returns the item at the index', () => {
    expect(itemAt(['a', 'b'], 1)).toBe('b');
  });

  it('throws naming the index and length when the index is out of range', () => {
    expect(() => itemAt(['a', 'b'], 2)).toThrow('Expected an item at index 2 of 2');
  });
});
