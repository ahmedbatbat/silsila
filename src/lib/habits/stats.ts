import { addDays, eachDate, endOfMonth, minIso, startOfMonth, startOfWeek, weekday } from "./dates.ts";
import type { Habit } from "./types";

export type DayState = "done" | "open" | "off" | "future";

export type Rate = { done: number; scheduled: number };

export function isScheduled(habit: Habit, iso: string): boolean {
  if (iso < habit.createdOn) return false;
  return habit.days.includes(weekday(iso));
}

export function dayState(habit: Habit, dates: readonly string[], iso: string, today: string): DayState {
  if (!isScheduled(habit, iso)) return "off";
  if (iso > today) return "future";
  return dates.includes(iso) ? "done" : "open";
}

/** Consecutive scheduled days done, ending today or yesterday if today is still open. */
export function currentStreak(habit: Habit, dates: readonly string[], today: string): number {
  const done = new Set(dates);
  let cursor = today;
  if (!(isScheduled(habit, today) && done.has(today))) cursor = addDays(today, -1);
  let count = 0;
  while (cursor >= habit.createdOn) {
    if (!isScheduled(habit, cursor)) {
      cursor = addDays(cursor, -1);
      continue;
    }
    if (!done.has(cursor)) break;
    count += 1;
    cursor = addDays(cursor, -1);
  }
  return count;
}

export function bestStreak(habit: Habit, dates: readonly string[], today: string): number {
  if (today < habit.createdOn) return 0;
  const done = new Set(dates);
  let best = 0;
  let run = 0;
  for (const day of eachDate(habit.createdOn, today)) {
    if (!isScheduled(habit, day)) continue;
    if (day === today && !done.has(day)) continue;
    if (done.has(day)) {
      run += 1;
      if (run > best) best = run;
    } else {
      run = 0;
    }
  }
  return best;
}

export function rate(habit: Habit, dates: readonly string[], from: string, to: string, today: string): Rate {
  const end = minIso(to, today);
  if (from > end) return { done: 0, scheduled: 0 };
  const doneSet = new Set(dates);
  let done = 0;
  let scheduled = 0;
  for (const day of eachDate(from, end)) {
    if (!isScheduled(habit, day)) continue;
    scheduled += 1;
    if (doneSet.has(day)) done += 1;
  }
  return { done, scheduled };
}

export type HabitStats = {
  current: number;
  best: number;
  week: Rate;
  month: Rate;
  trail: { date: string; state: DayState }[];
};

export function habitStats(habit: Habit, dates: readonly string[], today: string): HabitStats {
  const weekStart = startOfWeek(today);
  return {
    current: currentStreak(habit, dates, today),
    best: bestStreak(habit, dates, today),
    week: rate(habit, dates, weekStart, addDays(weekStart, 6), today),
    month: rate(habit, dates, startOfMonth(today), endOfMonth(today), today),
    trail: eachDate(addDays(today, -13), today).map((date) => ({
      date,
      state: dayState(habit, dates, date, today),
    })),
  };
}

export type Overview = {
  todayDone: number;
  todayTotal: number;
  streak: number;
  streakName: string;
  weekDone: number;
  weekScheduled: number;
};

export function overview(
  habits: readonly Habit[],
  checks: Readonly<Record<string, readonly string[]>>,
  today: string,
  nameOf: (habit: Habit) => string,
): Overview {
  const todayItems = habits.filter((habit) => isScheduled(habit, today));
  const todayDone = todayItems.filter((habit) => (checks[habit.id] ?? []).includes(today)).length;
  let streak = 0;
  let streakName = "";
  for (const habit of habits) {
    const current = currentStreak(habit, checks[habit.id] ?? [], today);
    if (current > streak) {
      streak = current;
      streakName = nameOf(habit);
    }
  }
  const weekStart = startOfWeek(today);
  let weekDone = 0;
  let weekScheduled = 0;
  for (const habit of habits) {
    const result = rate(habit, checks[habit.id] ?? [], weekStart, addDays(weekStart, 6), today);
    weekDone += result.done;
    weekScheduled += result.scheduled;
  }
  return { todayDone, todayTotal: todayItems.length, streak, streakName, weekDone, weekScheduled };
}

export function percent(part: Rate): string {
  if (part.scheduled === 0) return "–";
  return `${Math.round((part.done / part.scheduled) * 100)}%`;
}
