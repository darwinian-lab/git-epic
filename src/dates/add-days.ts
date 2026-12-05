import { parseIsoDateParts } from './parse-iso-date-parts.js';

export function addDays(isoDate: string, days: number): string {
  const [year, month, day] = parseIsoDateParts(isoDate);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}
