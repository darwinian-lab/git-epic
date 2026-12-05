export function parseIsoDateParts(isoDate: string): [year: number, month: number, day: number] {
  const [year = NaN, month = NaN, day = NaN] = isoDate.split('-').map(Number);
  return [year, month, day];
}
