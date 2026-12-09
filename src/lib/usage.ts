export type MeterTone = 'default' | 'warning' | 'danger';

/** Format a whole count with thousands separators (1000 → "1,000"). */
export function formatCount(n: number): string {
  return new Intl.NumberFormat('en-US').format(n);
}

/** Clamp a used/limit pair to a 0-100 percentage (limit 0 ⇒ 100%). */
export function usagePercent(used: number, limit: number): number {
  if (limit <= 0) return used > 0 ? 100 : 0;
  return Math.min(100, Math.round((used / limit) * 100));
}

/** Format an ISO cycle boundary as its UTC calendar date, e.g. "Jul 15, 2026". */
export function formatCycleDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
}

/** Meter color: red at the limit, amber from 80%, the brand color below that. */
export function usageTone(percent: number, over: boolean): MeterTone {
  if (over) return 'danger';
  if (percent >= 80) return 'warning';
  return 'default';
}

/** "1 test" / "36 tests". */
export function pluralize(n: number, noun: string): string {
  return `${formatCount(n)} ${noun}${n === 1 ? '' : 's'}`;
}
