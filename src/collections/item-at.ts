export function itemAt<Item>(items: readonly Item[], index: number): Item {
  const item = items[index];
  if (item === undefined) {
    throw new Error(`Expected an item at index ${String(index)} of ${String(items.length)}`);
  }
  return item;
}
