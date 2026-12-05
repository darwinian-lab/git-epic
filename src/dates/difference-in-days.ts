import { parseIsoDateParts } from './parse-iso-date-parts.js';

const millisecondsPerDay = 24 * 60 * 60 * 1000;

function utcMilliseconds(isoDate: string): number {
  const [year, month, day] = parseIsoDateParts(isoDate);
  return Date.UTC(year, month - 1, day);
}

export function differenceInDays(earlierDate: string, laterDate: string): number {
  return (utcMilliseconds(laterDate) - utcMilliseconds(earlierDate)) / millisecondsPerDay;
}
