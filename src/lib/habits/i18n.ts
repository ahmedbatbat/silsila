import { parseIso } from "./dates";
import type { DayState } from "./stats";
import type { IconName, Lang, Tone } from "./types";

export const WEEKDAYS: Record<Lang, string[]> = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ar: ["أحد", "إثن", "ثلا", "أرب", "خمي", "جمع", "سبت"],
};

const TONE_LABEL: Record<Lang, Record<Tone, string>> = {
  en: {
    sage: "Sage",
    sea: "Sea",
    ink: "Ink",
    clay: "Clay",
    olive: "Olive",
    dusk: "Dusk",
    wine: "Wine",
    bark: "Bark",
  },
  ar: {
    sage: "مريمية",
    sea: "بحر",
    ink: "حبر",
    clay: "طين",
    olive: "زيتون",
    dusk: "غسق",
    wine: "نبيذ",
    bark: "لحاء",
  },
};

const ICON_LABEL: Record<Lang, Record<IconName, string>> = {
  en: {
    footprints: "Walk",
    book: "Read",
    droplets: "Water",
    moon: "Night",
    dumbbell: "Train",
    pencil: "Write",
    coffee: "Coffee",
    heart: "Health",
    leaf: "Outdoors",
    music: "Music",
    sun: "Morning",
    bike: "Bike",
    brain: "Focus",
    utensils: "Meals",
    bed: "Sleep",
  },
  ar: {
    footprints: "مشي",
    book: "قراءة",
    droplets: "ماء",
    moon: "ليل",
    dumbbell: "تمرين",
    pencil: "كتابة",
    coffee: "قهوة",
    heart: "صحة",
    leaf: "خارج البيت",
    music: "موسيقى",
    sun: "صباح",
    bike: "دراجة",
    brain: "تركيز",
    utensils: "أكل",
    bed: "نوم",
  },
};

export function localeOf(lang: Lang): string {
  return lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB";
}

export function formatLongDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(localeOf(lang), {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(parseIso(iso));
}

export function formatMonth(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(localeOf(lang), {
    month: "long",
    year: "numeric",
  }).format(parseIso(iso));
}

export function formatDayMonth(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(localeOf(lang), {
    day: "numeric",
    month: "short",
  }).format(parseIso(iso));
}

export function scheduleLabel(days: number[], lang: Lang): string {
  if (days.length === 7) return lang === "ar" ? "كل يوم" : "Every day";
  const names = WEEKDAYS[lang];
  return [...days]
    .sort((a, b) => a - b)
    .map((day) => names[day] ?? "")
    .join(lang === "ar" ? "، " : ", ");
}

export function toneLabel(tone: Tone, lang: Lang): string {
  return TONE_LABEL[lang][tone];
}

export function iconLabel(icon: IconName, lang: Lang): string {
  return ICON_LABEL[lang][icon];
}

export function copy(lang: Lang) {
  const ar = lang === "ar";
  return {
    appName: ar ? "سلسلة" : "Silsila",
    tagline: ar ? "سلسلة من الأيام" : "A chain of days",
    newHabit: ar ? "عادة جديدة" : "New habit",
    editHabit: ar ? "تعديل العادة" : "Edit habit",
    save: ar ? "حفظ" : "Save",
    cancel: ar ? "إلغاء" : "Cancel",
    delete: ar ? "حذف" : "Delete",
    edit: ar ? "تعديل" : "Edit",
    deleteTitle: ar ? "حذف هذه العادة؟" : "Delete this habit?",
    deleteBody: (name: string) =>
      ar ? `«${name}» وسجلّها يروحون مع الحذف. ما يرجعون.` : `“${name}” and its history are removed. This can’t be undone.`,
    close: ar ? "إغلاق" : "Close",
    todayLabel: ar ? "اليوم" : "Today",
    streakLabel: ar ? "السلسلة" : "Streak",
    weekLabel: ar ? "الأسبوع" : "Week",
    monthLabel: ar ? "الشهر" : "Month",
    best: (n: number) => (ar ? `الأفضل ${n}` : `Best ${n}`),
    leftCaption: (remaining: number, total: number) => {
      if (total === 0) return ar ? "راحة" : "Rest";
      if (remaining === 0) return ar ? "مكتمل" : "Complete";
      return ar ? `باقي ${remaining}` : `${remaining} left`;
    },
    noStreak: ar ? "لا سلسلة جارية" : "No live streak",
    message: (remaining: number, total: number) => {
      if (total === 0) return ar ? "لا شيء مجدول اليوم. السلسلة ترتاح." : "Nothing scheduled today. The chain can rest.";
      if (remaining === 0) return ar ? "اليوم مكتمل. السلسلة متصلة." : "Today is complete. The chain holds.";
      if (remaining === 1) return ar ? "باقي عادة واحدة اليوم." : "One check left today.";
      if (ar && remaining === 2) return "باقي عادتان اليوم.";
      if (ar && remaining >= 3 && remaining <= 10) return `باقي ${remaining} عادات اليوم.`;
      if (ar) return `باقي ${remaining} عادة اليوم.`;
      return `${remaining} checks left today.`;
    },
    todayHeading: ar ? "تسجيل اليوم" : "Today’s checks",
    calendarHeading: ar ? "التقويم" : "Calendar",
    statsHeading: ar ? "كل عادة" : "Each habit",
    week: ar ? "أسبوع" : "Week",
    month: ar ? "شهر" : "Month",
    previous: ar ? "السابق" : "Previous",
    next: ar ? "التالي" : "Next",
    jumpToday: ar ? "العودة لليوم" : "Back to today",
    tapHint: ar ? "اضغط اليوم لتسجّله، حتى الأيام الماضية." : "Tap a day to check it off, including past days.",
    selectHint: ar ? "اختر يوماً لترى عادات وتسجّلها." : "Pick a day to see its habits and check them off.",
    emptyTitle: ar ? "لا عادات بعد" : "No habits yet",
    emptyBody: ar ? "أضف شيئًا صغيرًا يمكنك تسجيله اليوم." : "Add one small thing you can check off today.",
    restDay: ar ? "لا شيء مجدول اليوم." : "Nothing scheduled today.",
    futureNote: ar ? "هذا اليوم لم يأتِ بعد." : "This day hasn’t arrived yet.",
    nameLabel: ar ? "الاسم" : "Name",
    namePlaceholder: ar ? "مشي الصباح" : "Morning walk",
    nameError: ar ? "اكتب اسماً للعادة." : "Give the habit a name.",
    colorLabel: ar ? "اللون" : "Color",
    iconLabel: ar ? "الرمز" : "Icon",
    daysLabel: ar ? "الأيام" : "Days",
    daysError: ar ? "اختر يوماً واحداً على الأقل." : "Pick at least one day.",
    actions: ar ? "خيارات" : "Actions",
    savedLocal: ar ? "محفوظ على هذا الجهاز" : "Saved on this device",
    sampleNote: ar
      ? "عادات تجريبية للتجربة. عدّلها أو احذفها — تبقى على هذا الجهاز فقط."
      : "Sample habits so you can try the chain. Edit or delete them — they stay on this device.",
    langLabel: ar ? "اللغة" : "Language",
    summary: ar ? "ملخص" : "Summary",
    habitColumn: ar ? "العادة" : "Habit",
    stateDone: ar ? "تم" : "done",
    stateOpen: ar ? "لم يتم" : "not done",
    stateOff: ar ? "غير مجدول" : "not scheduled",
    stateFuture: ar ? "قادم" : "upcoming",
    trail: (done: number) => (ar ? `آخر 14 يوماً، ${done} مكتملة` : `Last 14 days, ${done} done`),
    check: (name: string, date: string, state: string) =>
      ar ? `${name}، ${date}، ${state}` : `${name}, ${date}, ${state}`,
    selectDay: (date: string) => (ar ? `اختيار ${date}` : `Select ${date}`),
    fraction: (done: number, total: number) => `${done}/${total}`,
    weekRange: (start: string, end: string) =>
      `${formatDayMonth(start, lang)} – ${formatDayMonth(end, lang)}`,
  };
}

export function stateLabel(state: DayState, lang: Lang): string {
  const t = copy(lang);
  if (state === "done") return t.stateDone;
  if (state === "open") return t.stateOpen;
  if (state === "future") return t.stateFuture;
  return t.stateOff;
}
