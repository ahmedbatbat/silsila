import * as Dialog from "@radix-ui/react-dialog";
import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { copy, iconLabel, toneLabel, WEEKDAYS } from "@/lib/habits/i18n";
import { ICONS } from "@/lib/habits/icons";
import { habitName, ICON_IDS, TONE_IDS, type Habit, type HabitDraft, type Lang } from "@/lib/habits/types";
import { cn } from "@/lib/cn";

type Props = {
  open: boolean;
  lang: Lang;
  habit: Habit | null;
  onOpenChange: (open: boolean) => void;
  onSave: (draft: HabitDraft, keepNames?: Pick<Habit, "name" | "nameAr">) => void;
  onDelete?: () => void;
};

export function HabitDialog({ open, lang, habit, onOpenChange, onSave, onDelete }: Props) {
  const t = copy(lang);
  const [name, setName] = useState("");
  const [tone, setTone] = useState<HabitDraft["tone"]>("sage");
  const [icon, setIcon] = useState<HabitDraft["icon"]>("footprints");
  const [days, setDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [nameError, setNameError] = useState(false);
  const [daysError, setDaysError] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(habit ? habitName(habit, lang) : "");
    setTone(habit?.tone ?? "sage");
    setIcon(habit?.icon ?? "footprints");
    setDays(habit?.days ?? [0, 1, 2, 3, 4, 5, 6]);
    setNameError(false);
    setDaysError(false);
  }, [open, habit, lang]);

  function toggleDay(day: number) {
    setDays((current) => {
      if (current.includes(day)) {
        if (current.length === 1) {
          setDaysError(true);
          return current;
        }
        setDaysError(false);
        return current.filter((item) => item !== day);
      }
      setDaysError(false);
      return [...current, day].sort((a, b) => a - b);
    });
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay fixed inset-0 z-40 bg-foreground/40" />
        <Dialog.Content className="modal" aria-describedby={undefined}>
          <div className="flex items-start justify-between gap-3">
            <Dialog.Title className="text-lg font-medium">{habit ? t.editHabit : t.newHabit}</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-lg text-muted" aria-label={t.close}>
              <X className="size-4" />
            </Dialog.Close>
          </div>
          <form
            className="mt-4 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const trimmed = name.trim();
              if (!trimmed) {
                setNameError(true);
                return;
              }
              if (days.length === 0) {
                setDaysError(true);
                return;
              }
              const unchanged = habit ? trimmed === habitName(habit, lang) : false;
              onSave(
                { name: trimmed, tone, icon, days },
                unchanged && habit ? { name: habit.name, nameAr: habit.nameAr } : undefined,
              );
            }}
          >
            <label className="grid gap-1.5 text-sm font-medium">
              {t.nameLabel}
              <input
                className="field font-normal"
                value={name}
                maxLength={48}
                placeholder={t.namePlaceholder}
                autoComplete="off"
                aria-invalid={nameError}
                onChange={(event) => {
                  setName(event.target.value);
                  if (event.target.value.trim()) setNameError(false);
                }}
              />
              {nameError ? (
                <span className="text-sm font-normal text-danger" role="alert">
                  {t.nameError}
                </span>
              ) : null}
            </label>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">{t.colorLabel}</legend>
              <div className="flex flex-wrap gap-2">
                {TONE_IDS.map((id) => {
                  const selected = tone === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      data-tone={id}
                      aria-pressed={selected}
                      aria-label={toneLabel(id, lang)}
                      className={cn(
                        "grid size-11 place-items-center rounded-lg",
                        selected && "ring-2 ring-primary ring-offset-2 ring-offset-card",
                      )}
                      style={{ background: "var(--tone)" }}
                      onClick={() => setTone(id)}
                    >
                      {selected ? <Check className="size-4 text-on-tone" /> : <span className="sr-only">{toneLabel(id, lang)}</span>}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">{t.iconLabel}</legend>
              <div className="grid grid-cols-5 gap-2">
                {ICON_IDS.map((id) => {
                  const Icon = ICONS[id];
                  const selected = icon === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      aria-label={iconLabel(id, lang)}
                      className={cn(
                        "grid h-11 place-items-center rounded-lg border text-foreground",
                        selected ? "border-primary bg-background" : "border-border bg-card",
                      )}
                      onClick={() => setIcon(id)}
                    >
                      <Icon className="size-4" />
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">{t.daysLabel}</legend>
              <div className="grid grid-cols-7 gap-1">
                {WEEKDAYS[lang].map((label, day) => {
                  const selected = days.includes(day);
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={selected}
                      className={cn(
                        "h-11 rounded-lg text-xs font-medium",
                        selected ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground",
                      )}
                      onClick={() => toggleDay(day)}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              {daysError ? (
                <span className="text-sm text-danger" role="alert">
                  {t.daysError}
                </span>
              ) : null}
            </fieldset>

            <div className="flex items-center justify-between gap-2 pt-1">
              {habit && onDelete ? (
                <button type="button" className="h-11 rounded-lg px-2 text-sm font-medium text-danger" onClick={onDelete}>
                  {t.delete}
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  className="h-11 rounded-lg border border-border bg-card px-4 text-sm font-medium"
                  onClick={() => onOpenChange(false)}
                >
                  {t.cancel}
                </button>
                <button type="submit" className="h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">
                  {t.save}
                </button>
              </div>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
