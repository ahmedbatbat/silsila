import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { addDays, todayIso } from "./dates";
import { buildSeed } from "./seed";
import { isScheduled } from "./stats";
import type { CalendarMode, Habit, HabitDraft, Lang } from "./types";

type State = {
  habits: Habit[];
  checks: Record<string, string[]>;
  lang: Lang;
  calendar: CalendarMode;
  initialized: boolean;
  setLang: (lang: Lang) => void;
  setCalendar: (calendar: CalendarMode) => void;
  toggleCheck: (habitId: string, date: string) => void;
  addHabit: (draft: HabitDraft) => void;
  updateHabit: (id: string, draft: HabitDraft, keepNames?: Pick<Habit, "name" | "nameAr">) => void;
  deleteHabit: (id: string) => void;
  ensureSeed: (today: string) => void;
};

let allowPersist = false;

const memoryStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const browserStorage = {
  getItem: (name: string) => localStorage.getItem(name),
  setItem: (name: string, value: string) => {
    if (!allowPersist) return;
    localStorage.setItem(name, value);
  },
  removeItem: (name: string) => localStorage.removeItem(name),
};

export function enablePersist() {
  allowPersist = true;
}

export function readSavedState(): Partial<State> | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem("silsila.v1");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { state?: Partial<State> };
    if (!parsed.state?.initialized) return null;
    return parsed.state;
  } catch {
    return null;
  }
}

export const useHabitStore = create<State>()(
  persist(
    (set, get) => ({
      habits: [],
      checks: {},
      lang: "en",
      calendar: "week",
      initialized: false,
      setLang: (lang) => set({ lang }),
      setCalendar: (calendar) => set({ calendar }),
      toggleCheck: (habitId, date) => {
        const habit = get().habits.find((item) => item.id === habitId);
        if (!habit || date > todayIso() || !isScheduled(habit, date)) return;
        set((state) => {
          const current = state.checks[habitId] ?? [];
          const next = current.includes(date)
            ? current.filter((item) => item !== date)
            : [...current, date].sort();
          return { checks: { ...state.checks, [habitId]: next } };
        });
      },
      addHabit: (draft) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              id: crypto.randomUUID(),
              name: draft.name.trim(),
              tone: draft.tone,
              icon: draft.icon,
              days: [...draft.days].sort((a, b) => a - b),
              createdOn: todayIso(),
            },
          ],
        })),
      updateHabit: (id, draft, keepNames) =>
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id
              ? {
                  ...habit,
                  name: keepNames?.name ?? draft.name.trim(),
                  nameAr: keepNames?.nameAr,
                  tone: draft.tone,
                  icon: draft.icon,
                  days: [...draft.days].sort((a, b) => a - b),
                }
              : habit,
          ),
        })),
      deleteHabit: (id) =>
        set((state) => {
          const rest = { ...state.checks };
          delete rest[id];
          return { habits: state.habits.filter((habit) => habit.id !== id), checks: rest };
        }),
      ensureSeed: (today) => {
        const current = get();
        const demo = current.habits.length > 0 && current.habits.every((habit) => habit.id.startsWith("seed-"));
        const seedStart = demo ? current.habits[0]?.createdOn : undefined;
        if (current.initialized && (!demo || seedStart === addDays(today, -27))) return;
        if (current.initialized && !demo) return;
        const lang = current.initialized ? current.lang : "en";
        const seeded = buildSeed(today, lang);
        set({ ...seeded, lang, initialized: true, calendar: current.calendar ?? "week" });
      },
    }),
    {
      name: "silsila.v1",
      storage: createJSONStorage(() => (typeof window === "undefined" ? memoryStorage : browserStorage)),
      skipHydration: true,
      partialize: (state) => ({
        habits: state.habits,
        checks: state.checks,
        lang: state.lang,
        calendar: state.calendar,
        initialized: state.initialized,
      }),
    },
  ),
);
