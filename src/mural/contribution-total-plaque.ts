import type { ContributionDay } from '../history-snapshot.js';
import { compactCount } from './compact-count.js';

export function contributionTotalPlaque(days: ContributionDay[]): string | undefined {
  const total = days.reduce((sum, day) => sum + day.count, 0);
  return total > 0 ? compactCount(total) : undefined;
}
