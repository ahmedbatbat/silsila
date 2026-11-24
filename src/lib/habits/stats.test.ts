import assert from "node:assert/strict";
import test from "node:test";
import { addDays } from "./dates.ts";
import { buildSeed } from "./seed.ts";
import { bestStreak, currentStreak, isScheduled, overview } from "./stats.ts";
import { habitName } from "./types.ts";

test("sample chains are motivating and today stays open", () => {
  const today = "2026-11-24";
  const { habits, checks } = buildSeed(today, "en");
  for (const habit of habits) {
    const dates = checks[habit.id] ?? [];
    assert.equal(dates.includes(today), false);
    for (const date of dates) {
      assert.ok(date < today, date);
      assert.ok(date >= habit.createdOn);
      assert.equal(isScheduled(habit, date), true, `${habit.id} ${date}`);
    }
    assert.ok(bestStreak(habit, dates, today) >= currentStreak(habit, dates, today));
  }
  assert.equal(currentStreak(habits[0]!, checks["seed-walk"] ?? [], today), 8);
  assert.equal(currentStreak(habits[1]!, checks["seed-read"] ?? [], today), 3);
  assert.equal(currentStreak(habits[2]!, checks["seed-water"] ?? [], today), 10);
  const view = overview(habits, checks, today, (habit) => habitName(habit, "ar"));
  assert.equal(view.todayDone, 0);
  assert.equal(view.todayTotal, 4);
  assert.equal(view.streak, 10);
  assert.equal(view.streakName, "شرب الماء");
  assert.ok(view.weekScheduled > view.weekDone);
  assert.equal(addDays(today, -27), habits[0]?.createdOn);
});
