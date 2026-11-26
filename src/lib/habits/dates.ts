export function isoOf(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayIso(): string {
  return isoOf(new Date());
}

/** Same calendar day on the server HTML and the first client render. */
export function stampedToday(): string {
  if (typeof document !== "undefined") {
    const value = document.documentElement.getAttribute("data-today");
    if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  }
  return todayIso();
}

export function parseIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

export function weekday(iso: string): number {
  return parseIso(iso).getDay();
}

export function addDays(iso: string, days: number): string {
  const date = parseIso(iso);
  date.setDate(date.getDate() + days);
  return isoOf(date);
}

export function startOfWeek(iso: string): string {
  return addDays(iso, -weekday(iso));
}

export function startOfMonth(iso: string): string {
  const date = parseIso(iso);
  return isoOf(new Date(date.getFullYear(), date.getMonth(), 1));
}

export function endOfMonth(iso: string): string {
  const date = parseIso(iso);
  return isoOf(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}

export function shiftMonth(iso: string, delta: number): string {
  const date = parseIso(iso);
  return isoOf(new Date(date.getFullYear(), date.getMonth() + delta, 1));
}

export function minIso(a: string, b: string): string {
  return a < b ? a : b;
}

export function eachDate(from: string, to: string): string[] {
  if (from > to) return [];
  const out: string[] = [];
  let cursor = from;
  while (cursor <= to) {
    out.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return out;
}

/** Weeks of the month containing `iso`. Sunday is column 0. */
export function monthMatrix(iso: string): (string | null)[][] {
  const start = startOfMonth(iso);
  const end = endOfMonth(iso);
  const cells: (string | null)[] = Array.from({ length: weekday(start) }, () => null);
  for (const day of eachDate(start, end)) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (string | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
