import * as AlertDialog from "@radix-ui/react-alert-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HabitDialog } from "@/components/habit-dialog";
import { cn } from "@/lib/cn";
import {
  addDays,
  eachDate,
  endOfMonth,
  monthMatrix,
  shiftMonth,
  startOfMonth,
  startOfWeek,
  todayIso,
} from "@/lib/habits/dates";
import { copy, formatLongDate, formatMonth, scheduleLabel, stateLabel, WEEKDAYS } from "@/lib/habits/i18n";
import { ICONS } from "@/lib/habits/icons";
import { dayState, habitStats, isScheduled, overview, percent, type DayState } from "@/lib/habits/stats";
import { useHabitStore } from "@/lib/habits/store";
import { habitName, type Habit, type HabitDraft } from "@/lib/habits/types";

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-primary" aria-hidden="true">
      <circle cx="9" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="15" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function HabitApp() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const persist = useHabitStore.persist;
    const finish = () => {
      useHabitStore.getState().ensureSeed();
      setReady(true);
    };
    const unsub = persist.onFinishHydration(finish);
    if (persist.hasHydrated()) finish();
    return unsub;
  }, []);

  if (!ready) return <ShellSkeleton />;
  return <Tracker />;
}

function ShellSkeleton() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-8">
      <div className="skeleton h-8 w-40 rounded-lg" />
      <div className="mt-6 grid grid-cols-3 gap-2">
        <div className="skeleton h-20 rounded-3xl" />
        <div className="skeleton h-20 rounded-3xl" />
        <div className="skeleton h-20 rounded-3xl" />
      </div>
      <div className="skeleton mt-6 h-16 rounded-2xl" />
      <div className="skeleton mt-2 h-16 rounded-2xl" />
    </main>
  );
}

function Tracker() {
  const habits = useHabitStore((state) => state.habits);
  const checks = useHabitStore((state) => state.checks);
  const lang = useHabitStore((state) => state.lang);
  const calendar = useHabitStore((state) => state.calendar);
  const setLang = useHabitStore((state) => state.setLang);
  const setCalendar = useHabitStore((state) => state.setCalendar);
  const toggleCheck = useHabitStore((state) => state.toggleCheck);
  const addHabit = useHabitStore((state) => state.addHabit);
  const updateHabit = useHabitStore((state) => state.updateHabit);
  const deleteHabit = useHabitStore((state) => state.deleteHabit);

  const [today, setToday] = useState(todayIso);
  const [anchor, setAnchor] = useState(todayIso);
  const [selected, setSelected] = useState(todayIso);
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "سلسلة" : "Silsila";
  }, [lang]);

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = todayIso();
      setToday((prev) => (prev === next ? prev : next));
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const t = copy(lang);
  const nameOf = (habit: Habit) => habitName(habit, lang);
  const summary = overview(habits, checks, today, nameOf);
  const editing = habits.find((habit) => habit.id === editingId) ?? null;
  const deleting = habits.find((habit) => habit.id === deleteId) ?? null;
  const sample = habits.length > 0 && habits.every((habit) => habit.id.startsWith("seed-"));
  const remaining = summary.todayTotal - summary.todayDone;
  const weekPct = summary.weekScheduled === 0 ? "–" : `${Math.round((summary.weekDone / summary.weekScheduled) * 100)}%`;

  const weekStart = startOfWeek(anchor);
  const weekDays = eachDate(weekStart, addDays(weekStart, 6));
  const monthStart = startOfMonth(anchor);
  const viewingCurrent =
    calendar === "week" ? weekStart === startOfWeek(today) : monthStart === startOfMonth(today);
  const earliest = habits.reduce((min, habit) => (habit.createdOn < min ? habit.createdOn : min), today);
  const prevDisabled =
    calendar === "week" ? addDays(weekStart, -1) < addDays(startOfWeek(earliest), -7) : monthStart <= startOfMonth(earliest);
  const nextDisabled =
    calendar === "week" ? startOfWeek(addDays(anchor, 7)) > startOfWeek(today) : startOfMonth(shiftMonth(anchor, 1)) > startOfMonth(today);

  function go(delta: number) {
    if (calendar === "week") {
      setAnchor((current) => addDays(current, delta * 7));
      return;
    }
    const next = shiftMonth(anchor, delta);
    const start = startOfMonth(next);
    const end = endOfMonth(next);
    setAnchor(next);
    setSelected((current) => {
      if (current >= start && current <= end && current <= today) return current;
      if (today >= start && today <= end) return today;
      const last = end < today ? end : today;
      return last < start ? start : last;
    });
  }

  function jumpToday() {
    setAnchor(today);
    setSelected(today);
  }

  function selectDay(iso: string) {
    setSelected(iso);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    });
  }

  function saveHabit(draft: HabitDraft, keepNames?: Pick<Habit, "name" | "nameAr">) {
    if (editing) updateHabit(editing.id, draft, keepNames);
    else addHabit(draft);
    setCreating(false);
    setEditingId(null);
  }

  function askDelete(id: string) {
    setCreating(false);
    setEditingId(null);
    setDeleteId(id);
  }

  const todayHabits = habits.filter((habit) => isScheduled(habit, today));

  return (
    <div className="enter min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border bg-background">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Mark />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{t.appName}</p>
              <p className="truncate text-xs text-muted">{t.tagline}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="inline-flex rounded-full border border-border bg-card p-1" role="group" aria-label={t.langLabel}>
              <LangButton active={lang === "en"} onClick={() => setLang("en")}>
                EN
              </LangButton>
              <LangButton active={lang === "ar"} onClick={() => setLang("ar")}>
                عربي
              </LangButton>
            </div>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground sm:hidden"
              aria-label={t.newHabit}
              onClick={() => setCreating(true)}
            >
              <Plus className="size-4" />
            </button>
            <button
              type="button"
              className="hidden h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground sm:inline-flex"
              onClick={() => setCreating(true)}
            >
              <Plus className="size-4" />
              {t.newHabit}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6">
        <p className="text-sm text-muted">{t.todayLabel}</p>
        <h1 className="display mt-1 text-3xl font-medium leading-tight">{formatLongDate(today, lang)}</h1>
        <p className="mt-3 border-s-2 border-primary ps-3 text-sm">{t.message(remaining, summary.todayTotal)}</p>

        <section className="mt-5 grid grid-cols-3 gap-2" aria-label={t.summary}>
          <StatCard label={t.todayLabel} value={summary.todayTotal === 0 ? "–" : t.fraction(summary.todayDone, summary.todayTotal)} caption={t.leftCaption(remaining, summary.todayTotal)} />
          <StatCard label={t.streakLabel} value={String(summary.streak)} caption={summary.streakName || t.noStreak} />
          <StatCard
            label={t.weekLabel}
            value={weekPct}
            caption={summary.weekScheduled ? t.fraction(summary.weekDone, summary.weekScheduled) : "–"}
          />
        </section>

        {sample ? <p className="mt-4 text-xs text-subtle">{t.sampleNote}</p> : null}

        <section className="mt-8" aria-labelledby="today-heading">
          <h2 id="today-heading" className="text-sm font-medium text-muted">
            {t.todayHeading}
          </h2>
          {habits.length === 0 ? (
            <EmptyState title={t.emptyTitle} body={t.emptyBody} action={t.newHabit} onAdd={() => setCreating(true)} />
          ) : todayHabits.length === 0 ? (
            <p className="mt-3 text-sm text-muted">{t.restDay}</p>
          ) : (
            <ul className="mt-3 grid gap-2">
              {todayHabits.map((habit) => (
                <HabitRow
                  key={habit.id}
                  habit={habit}
                  lang={lang}
                  done={(checks[habit.id] ?? []).includes(today)}
                  date={today}
                  streak={habitStats(habit, checks[habit.id] ?? [], today).current}
                  onToggle={() => toggleCheck(habit.id, today)}
                  onEdit={() => setEditingId(habit.id)}
                  onDelete={() => askDelete(habit.id)}
                />
              ))}
            </ul>
          )}
        </section>

        {habits.length > 0 ? (
          <section className="mt-8" aria-labelledby="calendar-heading">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="calendar-heading" className="text-sm font-medium text-muted">
                {t.calendarHeading}
              </h2>
              <div className="inline-flex rounded-full border border-border bg-card p-1" role="group" aria-label={t.calendarHeading}>
                <LangButton active={calendar === "week"} onClick={() => setCalendar("week")}>
                  {t.week}
                </LangButton>
                <LangButton active={calendar === "month"} onClick={() => setCalendar("month")}>
                  {t.month}
                </LangButton>
              </div>
            </div>

            <div className="mt-3 rounded-3xl border border-border bg-card p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <IconNav label={t.previous} disabled={prevDisabled} onClick={() => go(-1)}>
                  <ChevronLeft className="size-4 rtl:rotate-180" />
                </IconNav>
                <div className="min-w-0 text-center">
                  <p className="truncate text-sm font-medium">
                    {calendar === "week" ? t.weekRange(weekStart, addDays(weekStart, 6)) : formatMonth(anchor, lang)}
                  </p>
                  {viewingCurrent ? null : (
                    <button type="button" className="mt-0.5 text-xs font-medium text-primary" onClick={jumpToday}>
                      {t.jumpToday}
                    </button>
                  )}
                </div>
                <IconNav label={t.next} disabled={nextDisabled} onClick={() => go(1)}>
                  <ChevronRight className="size-4 rtl:rotate-180" />
                </IconNav>
              </div>

              {calendar === "week" ? (
                <WeekGrid
                  habits={habits}
                  checks={checks}
                  days={weekDays}
                  today={today}
                  lang={lang}
                  onToggle={toggleCheck}
                />
              ) : (
                <MonthGrid
                  habits={habits}
                  checks={checks}
                  anchor={anchor}
                  today={today}
                  selected={selected}
                  lang={lang}
                  onSelect={selectDay}
                />
              )}
              <p className="mt-3 text-xs text-subtle">{calendar === "week" ? t.tapHint : t.selectHint}</p>
            </div>

            {calendar === "month" ? (
              <div ref={panelRef} className="mt-3">
                <DayPanel
                  date={selected <= today ? selected : selected}
                  today={today}
                  habits={habits}
                  checks={checks}
                  lang={lang}
                  onToggle={toggleCheck}
                />
              </div>
            ) : null}
          </section>
        ) : null}

        {habits.length > 0 ? (
          <section className="mt-8" aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="text-sm font-medium text-muted">
              {t.statsHeading}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {habits.map((habit) => (
                <StatsCard key={habit.id} habit={habit} dates={checks[habit.id] ?? []} today={today} lang={lang} />
              ))}
            </div>
          </section>
        ) : null}

        <footer className="mt-10 text-center text-xs text-subtle">{t.savedLocal}</footer>
      </main>

      <HabitDialog
        open={creating || Boolean(editing)}
        lang={lang}
        habit={editing}
        onOpenChange={(open) => {
          if (!open) {
            setCreating(false);
            setEditingId(null);
          }
        }}
        onSave={saveHabit}
        onDelete={editing ? () => askDelete(editing.id) : undefined}
      />

      <AlertDialog.Root open={Boolean(deleting)} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialog.Portal>
          <AlertDialog.Overlay className="overlay fixed inset-0 z-40 bg-foreground/40" />
          <AlertDialog.Content className="modal">
            <AlertDialog.Title className="text-lg font-medium">{t.deleteTitle}</AlertDialog.Title>
            <AlertDialog.Description className="mt-2 text-sm text-muted">
              {t.deleteBody(deleting ? nameOf(deleting) : "")}
            </AlertDialog.Description>
            <div className="mt-5 flex justify-end gap-2">
              <AlertDialog.Cancel className="h-11 rounded-lg border border-border bg-card px-4 text-sm font-medium">
                {t.cancel}
              </AlertDialog.Cancel>
              <AlertDialog.Action
                className="h-11 rounded-lg bg-danger px-4 text-sm font-medium text-on-tone"
                onClick={() => {
                  if (deleteId) deleteHabit(deleteId);
                  setDeleteId(null);
                }}
              >
                {t.delete}
              </AlertDialog.Action>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  );
}

function LangButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "h-9 rounded-full px-3 text-sm font-medium",
        active ? "bg-primary text-primary-foreground" : "text-muted",
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function IconNav({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="grid size-11 shrink-0 place-items-center rounded-lg border border-border disabled:opacity-40"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function StatCard({ label, value, caption }: { label: string; value: string; caption: string }) {
  return (
    <div className="min-w-0 rounded-3xl border border-border bg-card p-3 sm:p-4">
      <p className="truncate text-xs text-muted">{label}</p>
      <p className="mt-1 truncate text-2xl font-medium tabular-nums">{value}</p>
      <p className="truncate text-xs text-subtle">{caption}</p>
    </div>
  );
}

function EmptyState({ title, body, action, onAdd }: { title: string; body: string; action: string; onAdd: () => void }) {
  return (
    <div className="mt-3 rounded-3xl border border-dashed border-border px-6 py-10 text-center">
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{body}</p>
      <button
        type="button"
        className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
        onClick={onAdd}
      >
        <Plus className="size-4" />
        {action}
      </button>
    </div>
  );
}

function HabitRow({
  habit,
  lang,
  done,
  date,
  streak,
  onToggle,
  onEdit,
  onDelete,
}: {
  habit: Habit;
  lang: "en" | "ar";
  done: boolean;
  date: string;
  streak: number;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const t = copy(lang);
  const name = habitName(habit, lang);
  const Icon = ICONS[habit.icon];
  const state = done ? t.stateDone : t.stateOpen;
  return (
    <li className="flex items-center gap-2 rounded-2xl border border-border bg-card p-2 sm:gap-3">
      <button
        type="button"
        data-tone={habit.tone}
        data-on={done ? "1" : "0"}
        className="tone-check shrink-0"
        aria-pressed={done}
        aria-label={t.check(name, formatLongDate(date, lang), state)}
        onClick={onToggle}
      >
        {done ? <Check className="size-4" strokeWidth={2.5} /> : null}
      </button>
      <span data-tone={habit.tone} className="tone-tile grid size-10 shrink-0 place-items-center rounded-lg">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className="truncate text-xs text-muted">
          {scheduleLabel(habit.days, lang)}
          <span className="px-1 text-subtle">·</span>
          {lang === "ar" ? `سلسلة ${streak}` : `${streak}-day streak`}
        </p>
      </div>
      <RowMenu label={`${t.actions}: ${name}`} editLabel={t.edit} deleteLabel={t.delete} onEdit={onEdit} onDelete={onDelete} />
    </li>
  );
}

function RowMenu({
  label,
  editLabel,
  deleteLabel,
  onEdit,
  onDelete,
}: {
  label: string;
  editLabel: string;
  deleteLabel: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="grid size-11 shrink-0 place-items-center rounded-lg text-muted" aria-label={label}>
        <MoreHorizontal className="size-4" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 min-w-40 rounded-xl border border-border bg-card p-1"
        >
          <DropdownMenu.Item
            className="flex h-11 items-center gap-2 rounded-lg px-3 text-sm outline-none data-highlighted:bg-background"
            onSelect={onEdit}
          >
            <Pencil className="size-4" />
            {editLabel}
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="flex h-11 items-center gap-2 rounded-lg px-3 text-sm text-danger outline-none data-highlighted:bg-background"
            onSelect={onDelete}
          >
            <Trash2 className="size-4" />
            {deleteLabel}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function WeekGrid({
  habits,
  checks,
  days,
  today,
  lang,
  onToggle,
}: {
  habits: Habit[];
  checks: Record<string, string[]>;
  days: string[];
  today: string;
  lang: "en" | "ar";
  onToggle: (habitId: string, date: string) => void;
}) {
  const t = copy(lang);
  const labels = WEEKDAYS[lang];

  return (
    <div className="mt-4">
      <div className="grid grid-cols-7 gap-1">
        {days.map((date, index) => (
          <span
            key={date}
            className={cn(
              "flex flex-col items-center pb-1 text-xs",
              date === today ? "font-medium text-foreground" : "text-subtle",
            )}
          >
            {labels[index]}
            <span className={cn("mt-1 size-1 rounded-full", date === today ? "bg-primary" : "bg-transparent")} />
          </span>
        ))}
      </div>
      <div className="grid gap-3">
        {habits.map((habit) => {
          const name = habitName(habit, lang);
          const dates = checks[habit.id] ?? [];
          return (
            <div key={habit.id} className="grid gap-1.5">
              <p className="flex min-w-0 items-center gap-2 text-sm font-medium">
                <span data-tone={habit.tone} className="size-2 shrink-0 rounded-full" style={{ background: "var(--tone)" }} />
                <span className="truncate">{name}</span>
              </p>
              <div className="grid grid-cols-7 gap-1">
                {days.map((date) => {
                  const state = dayState(habit, dates, date, today);
                  const disabled = state === "off" || state === "future";
                  return (
                    <button
                      key={date}
                      type="button"
                      data-tone={habit.tone}
                      data-state={state}
                      className="day-cell"
                      disabled={disabled}
                      aria-pressed={state === "done"}
                      aria-label={t.check(name, formatLongDate(date, lang), stateLabel(state, lang))}
                      onClick={() => onToggle(habit.id, date)}
                    >
                      {state === "done" ? <Check className="size-4" strokeWidth={2.5} /> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1">
        {days.map((date) => {
          if (date > today) return <span key={date} className="text-center text-xs text-subtle">–</span>;
          let scheduled = 0;
          let done = 0;
          for (const habit of habits) {
            if (!isScheduled(habit, date)) continue;
            scheduled += 1;
            if ((checks[habit.id] ?? []).includes(date)) done += 1;
          }
          return (
            <span key={date} className="text-center text-xs tabular-nums text-subtle">
              {scheduled ? `${done}/${scheduled}` : "–"}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function MonthGrid({
  habits,
  checks,
  anchor,
  today,
  selected,
  lang,
  onSelect,
}: {
  habits: Habit[];
  checks: Record<string, string[]>;
  anchor: string;
  today: string;
  selected: string;
  lang: "en" | "ar";
  onSelect: (iso: string) => void;
}) {
  const t = copy(lang);
  const labels = WEEKDAYS[lang];
  const weeks = monthMatrix(anchor);

  return (
    <div className="mt-3">
      <div className="grid grid-cols-7 gap-1">
        {labels.map((label) => (
          <span key={label} className="pb-1 text-center text-xs text-subtle">
            {label}
          </span>
        ))}
        {weeks.flat().map((date, index) => {
          if (!date) return <span key={`pad-${index}`} />;
          const scheduled = habits.filter((habit) => isScheduled(habit, date));
          return (
            <button
              key={date}
              type="button"
              className="month-cell"
              data-selected={date === selected ? "1" : "0"}
              data-today={date === today ? "1" : "0"}
              aria-pressed={date === selected}
              aria-label={t.selectDay(formatLongDate(date, lang))}
              onClick={() => onSelect(date)}
            >
              <span className={cn("text-xs tabular-nums", date === today ? "font-medium" : "text-muted")}>
                {Number(date.slice(-2))}
              </span>
              <span className="mt-auto flex flex-wrap gap-0.5">
                {scheduled.slice(0, 6).map((habit) => {
                  const state: DayState = dayState(habit, checks[habit.id] ?? [], date, today);
                  const on = state === "done";
                  return <span key={habit.id} data-tone={habit.tone} data-on={on ? "1" : "0"} data-future={state === "future" ? "1" : "0"} className="tick" />;
                })}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DayPanel({
  date,
  today,
  habits,
  checks,
  lang,
  onToggle,
}: {
  date: string;
  today: string;
  habits: Habit[];
  checks: Record<string, string[]>;
  lang: "en" | "ar";
  onToggle: (habitId: string, date: string) => void;
}) {
  const t = copy(lang);
  const future = date > today;
  const scheduled = habits.filter((habit) => isScheduled(habit, date));
  return (
    <div className="rounded-3xl border border-border bg-card p-4">
      <h3 className="text-sm font-medium" aria-live="polite">
        {formatLongDate(date, lang)}
      </h3>
      {future ? <p className="mt-2 text-sm text-muted">{t.futureNote}</p> : null}
      {!future && scheduled.length === 0 ? <p className="mt-2 text-sm text-muted">{t.restDay}</p> : null}
      {scheduled.length > 0 ? (
        <ul className="mt-3 grid gap-2">
          {scheduled.map((habit) => {
            const done = (checks[habit.id] ?? []).includes(date);
            const name = habitName(habit, lang);
            return (
              <li key={habit.id} className="flex items-center gap-3">
                <button
                  type="button"
                  data-tone={habit.tone}
                  data-on={done ? "1" : "0"}
                  className="tone-check"
                  disabled={future}
                  aria-pressed={done}
                  aria-label={t.check(name, formatLongDate(date, lang), done ? t.stateDone : t.stateOpen)}
                  onClick={() => onToggle(habit.id, date)}
                >
                  {done ? <Check className="size-4" strokeWidth={2.5} /> : null}
                </button>
                <span className="min-w-0 truncate text-sm font-medium">{name}</span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function StatsCard({ habit, dates, today, lang }: { habit: Habit; dates: string[]; today: string; lang: "en" | "ar" }) {
  const t = copy(lang);
  const stats = habitStats(habit, dates, today);
  const Icon = ICONS[habit.icon];
  const name = habitName(habit, lang);
  const doneTrail = stats.trail.filter((bit) => bit.state === "done").length;
  return (
    <article className="rounded-3xl border border-border bg-card p-4">
      <div className="flex items-center gap-3">
        <span data-tone={habit.tone} className="tone-tile grid size-10 shrink-0 place-items-center rounded-lg">
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-medium">{name}</h3>
          <p className="truncate text-xs text-muted">{scheduleLabel(habit.days, lang)}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Metric label={t.streakLabel} value={String(stats.current)} caption={t.best(stats.best)} />
        <Metric label={t.weekLabel} value={percent(stats.week)} caption={stats.week.scheduled ? t.fraction(stats.week.done, stats.week.scheduled) : "–"} />
        <Metric label={t.monthLabel} value={percent(stats.month)} caption={stats.month.scheduled ? t.fraction(stats.month.done, stats.month.scheduled) : "–"} />
      </div>
      <div className="mt-4 flex gap-1" role="img" aria-label={t.trail(doneTrail)}>
        {stats.trail.map((bit) => (
          <span key={bit.date} data-tone={habit.tone} data-state={bit.state} className="trail-bit" />
        ))}
      </div>
    </article>
  );
}

function Metric({ label, value, caption }: { label: string; value: string; caption: string }) {
  return (
    <div className="min-w-0">
      <p className="truncate text-xs text-muted">{label}</p>
      <p className="truncate text-xl font-medium tabular-nums">{value}</p>
      <p className="truncate text-xs tabular-nums text-subtle">{caption}</p>
    </div>
  );
}
