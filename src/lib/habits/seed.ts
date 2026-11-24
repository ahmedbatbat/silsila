import { addDays, weekday } from "./dates.ts";
import type { Habit, Lang } from "./types";

export function buildSeed(today: string, _lang: Lang): { habits: Habit[]; checks: Record<string, string[]> } {
  const createdOn = addDays(today, -27);
  const habits: Habit[] = [
    {
      id: "seed-walk",
      name: "Morning walk",
      nameAr: "مشي الصباح",
      tone: "sage",
      icon: "footprints",
      days: [0, 1, 2, 3, 4, 5, 6],
      createdOn,
    },
    {
      id: "seed-read",
      name: "Read 20 minutes",
      nameAr: "قراءة 20 دقيقة",
      tone: "ink",
      icon: "book",
      days: [0, 1, 2, 3, 4, 5, 6],
      createdOn,
    },
    {
      id: "seed-water",
      name: "Drink water",
      nameAr: "شرب الماء",
      tone: "sea",
      icon: "droplets",
      days: [0, 1, 2, 3, 4, 5, 6],
      createdOn,
    },
    {
      id: "seed-workout",
      name: "Short workout",
      nameAr: "تمرين قصير",
      tone: "clay",
      icon: "dumbbell",
      days: [0, 2, 4, 6],
      createdOn,
    },
  ];

  const checks: Record<string, string[]> = {
    "seed-walk": [],
    "seed-read": [],
    "seed-water": [],
    "seed-workout": [],
  };

  for (let i = 27; i >= 1; i -= 1) {
    const date = addDays(today, -i);
    const day = weekday(date);
    if (i % 9 !== 0) checks["seed-walk"]?.push(date);
    if (i <= 3 || (i > 4 && i % 4 !== 0)) checks["seed-read"]?.push(date);
    if (i % 11 !== 0) checks["seed-water"]?.push(date);
    if ((day === 0 || day === 2 || day === 4 || day === 6) && i % 6 !== 0) {
      checks["seed-workout"]?.push(date);
    }
  }

  return { habits, checks };
}
