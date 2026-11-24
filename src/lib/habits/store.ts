import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { todayIso } from "./dates";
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
  ensureSeed: () => void;
};

function preferredLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  return navigator.language.toLowerCase().startsWith("ar") ? "ar" : "en";
}

const memoryStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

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
      ensureSeed: () => {
        if (get().initialized) return;
        const lang = preferredLang();
        const seeded = buildSeed(todayIso(), lang);
        set({ ...seeded, lang, initialized: true, calendar: "week" });
      },
    }),
    {
      name: "silsila.v1",
      storage: createJSONStorage(() => (typeof window === "undefined" ? memoryStorage : localStorage)),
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
