export const TONE_IDS = ["sage", "sea", "ink", "clay", "olive", "dusk", "wine", "bark"] as const;
export type Tone = (typeof TONE_IDS)[number];

export const ICON_IDS = [
  "footprints",
  "book",
  "droplets",
  "moon",
  "dumbbell",
  "pencil",
  "coffee",
  "heart",
  "leaf",
  "music",
  "sun",
  "bike",
  "brain",
  "utensils",
  "bed",
] as const;
export type IconName = (typeof ICON_IDS)[number];

export type Lang = "en" | "ar";
export type CalendarMode = "week" | "month";

export type Habit = {
  id: string;
  name: string;
  /** Sample habits only. Cleared once the user renames the habit. */
  nameAr?: string;
  tone: Tone;
  icon: IconName;
  /** 0 = Sunday … 6 = Saturday. At least one day. */
  days: number[];
  createdOn: string;
};

export type HabitDraft = {
  name: string;
  tone: Tone;
  icon: IconName;
  days: number[];
};

export function habitName(habit: Habit, lang: Lang): string {
  if (lang === "ar" && habit.nameAr) return habit.nameAr;
  return habit.name;
}
