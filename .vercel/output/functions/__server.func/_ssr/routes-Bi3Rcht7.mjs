import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime, a as AlertDialogDescription, c as AlertDialogTitle, d as DialogContent, f as DialogOverlay, i as AlertDialogContent, l as Dialog, m as DialogTitle, n as AlertDialogAction, o as AlertDialogOverlay, p as DialogPortal, r as AlertDialogCancel, s as AlertDialogPortal, t as AlertDialog, u as DialogClose } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as Bed, S as Bike, _ as ChevronRight, a as Sun, b as Brain, c as Music, d as Heart, f as Footprints, g as Coffee, h as Droplets, i as Trash2, l as Moon, m as Dumbbell, n as Utensils, o as Plus, p as Ellipsis, s as Pencil, t as X, u as Leaf, v as ChevronLeft, x as BookOpen, y as Check } from "../_libs/lucide-react.mjs";
import { a as DropdownMenuTrigger, i as DropdownMenuPortal, n as DropdownMenuContent, r as DropdownMenuItem, t as DropdownMenu } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bi3Rcht7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function isoOf(date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function todayIso() {
	return isoOf(/* @__PURE__ */ new Date());
}
function parseIso(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}
function weekday(iso) {
	return parseIso(iso).getDay();
}
function addDays(iso, days) {
	const date = parseIso(iso);
	date.setDate(date.getDate() + days);
	return isoOf(date);
}
function startOfWeek(iso) {
	return addDays(iso, -weekday(iso));
}
function startOfMonth(iso) {
	const date = parseIso(iso);
	return isoOf(new Date(date.getFullYear(), date.getMonth(), 1));
}
function endOfMonth(iso) {
	const date = parseIso(iso);
	return isoOf(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}
function shiftMonth(iso, delta) {
	const date = parseIso(iso);
	return isoOf(new Date(date.getFullYear(), date.getMonth() + delta, 1));
}
function minIso(a, b) {
	return a < b ? a : b;
}
function eachDate(from, to) {
	if (from > to) return [];
	const out = [];
	let cursor = from;
	while (cursor <= to) {
		out.push(cursor);
		cursor = addDays(cursor, 1);
	}
	return out;
}
/** Weeks of the month containing `iso`. Sunday is column 0. */
function monthMatrix(iso) {
	const start = startOfMonth(iso);
	const end = endOfMonth(iso);
	const cells = Array.from({ length: weekday(start) }, () => null);
	for (const day of eachDate(start, end)) cells.push(day);
	while (cells.length % 7 !== 0) cells.push(null);
	const weeks = [];
	for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
	return weeks;
}
var WEEKDAYS = {
	en: [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	],
	ar: [
		"أحد",
		"إثن",
		"ثلا",
		"أرب",
		"خمي",
		"جمع",
		"سبت"
	]
};
var TONE_LABEL = {
	en: {
		sage: "Sage",
		sea: "Sea",
		ink: "Ink",
		clay: "Clay",
		olive: "Olive",
		dusk: "Dusk",
		wine: "Wine",
		bark: "Bark"
	},
	ar: {
		sage: "مريمية",
		sea: "بحر",
		ink: "حبر",
		clay: "طين",
		olive: "زيتون",
		dusk: "غسق",
		wine: "نبيذ",
		bark: "لحاء"
	}
};
var ICON_LABEL = {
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
		bed: "Sleep"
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
		bed: "نوم"
	}
};
function localeOf(lang) {
	return lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB";
}
function formatLongDate(iso, lang) {
	return new Intl.DateTimeFormat(localeOf(lang), {
		weekday: "long",
		day: "numeric",
		month: "long"
	}).format(parseIso(iso));
}
function formatMonth(iso, lang) {
	return new Intl.DateTimeFormat(localeOf(lang), {
		month: "long",
		year: "numeric"
	}).format(parseIso(iso));
}
function formatDayMonth(iso, lang) {
	return new Intl.DateTimeFormat(localeOf(lang), {
		day: "numeric",
		month: "short"
	}).format(parseIso(iso));
}
function scheduleLabel(days, lang) {
	if (days.length === 7) return lang === "ar" ? "كل يوم" : "Every day";
	const names = WEEKDAYS[lang];
	return [...days].sort((a, b) => a - b).map((day) => names[day] ?? "").join(lang === "ar" ? "، " : ", ");
}
function toneLabel(tone, lang) {
	return TONE_LABEL[lang][tone];
}
function iconLabel(icon, lang) {
	return ICON_LABEL[lang][icon];
}
function copy(lang) {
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
		deleteBody: (name) => ar ? `«${name}» وسجلّها يروحون مع الحذف. ما يرجعون.` : `“${name}” and its history are removed. This can’t be undone.`,
		close: ar ? "إغلاق" : "Close",
		todayLabel: ar ? "اليوم" : "Today",
		streakLabel: ar ? "السلسلة" : "Streak",
		weekLabel: ar ? "الأسبوع" : "Week",
		monthLabel: ar ? "الشهر" : "Month",
		best: (n) => ar ? `الأفضل ${n}` : `Best ${n}`,
		leftCaption: (remaining, total) => {
			if (total === 0) return ar ? "راحة" : "Rest";
			if (remaining === 0) return ar ? "مكتمل" : "Complete";
			return ar ? `باقي ${remaining}` : `${remaining} left`;
		},
		noStreak: ar ? "لا سلسلة جارية" : "No live streak",
		message: (remaining, total) => {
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
		sampleNote: ar ? "عادات تجريبية للتجربة. عدّلها أو احذفها — تبقى على هذا الجهاز فقط." : "Sample habits so you can try the chain. Edit or delete them — they stay on this device.",
		langLabel: ar ? "اللغة" : "Language",
		summary: ar ? "ملخص" : "Summary",
		habitColumn: ar ? "العادة" : "Habit",
		stateDone: ar ? "تم" : "done",
		stateOpen: ar ? "لم يتم" : "not done",
		stateOff: ar ? "غير مجدول" : "not scheduled",
		stateFuture: ar ? "قادم" : "upcoming",
		trail: (done) => ar ? `آخر 14 يوماً، ${done} مكتملة` : `Last 14 days, ${done} done`,
		check: (name, date, state) => ar ? `${name}، ${date}، ${state}` : `${name}, ${date}, ${state}`,
		selectDay: (date) => ar ? `اختيار ${date}` : `Select ${date}`,
		fraction: (done, total) => `${done}/${total}`,
		weekRange: (start, end) => `${formatDayMonth(start, lang)} – ${formatDayMonth(end, lang)}`
	};
}
function stateLabel(state, lang) {
	const t = copy(lang);
	if (state === "done") return t.stateDone;
	if (state === "open") return t.stateOpen;
	if (state === "future") return t.stateFuture;
	return t.stateOff;
}
var ICONS = {
	footprints: Footprints,
	book: BookOpen,
	droplets: Droplets,
	moon: Moon,
	dumbbell: Dumbbell,
	pencil: Pencil,
	coffee: Coffee,
	heart: Heart,
	leaf: Leaf,
	music: Music,
	sun: Sun,
	bike: Bike,
	brain: Brain,
	utensils: Utensils,
	bed: Bed
};
var TONE_IDS = [
	"sage",
	"sea",
	"ink",
	"clay",
	"olive",
	"dusk",
	"wine",
	"bark"
];
var ICON_IDS = [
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
	"bed"
];
function habitName(habit, lang) {
	if (lang === "ar" && habit.nameAr) return habit.nameAr;
	return habit.name;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function HabitDialog({ open, lang, habit, onOpenChange, onSave, onDelete }) {
	const t = copy(lang);
	const [name, setName] = (0, import_react.useState)("");
	const [tone, setTone] = (0, import_react.useState)("sage");
	const [icon, setIcon] = (0, import_react.useState)("footprints");
	const [days, setDays] = (0, import_react.useState)([
		0,
		1,
		2,
		3,
		4,
		5,
		6
	]);
	const [nameError, setNameError] = (0, import_react.useState)(false);
	const [daysError, setDaysError] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setName(habit ? habitName(habit, lang) : "");
		setTone(habit?.tone ?? "sage");
		setIcon(habit?.icon ?? "footprints");
		setDays(habit?.days ?? [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		]);
		setNameError(false);
		setDaysError(false);
	}, [
		open,
		habit,
		lang
	]);
	function toggleDay(day) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "overlay fixed inset-0 z-40 bg-foreground/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "modal",
			"aria-describedby": void 0,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "text-lg font-medium",
					children: habit ? t.editHabit : t.newHabit
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					className: "grid size-11 place-items-center rounded-lg text-muted",
					"aria-label": t.close,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 grid gap-4",
				onSubmit: (event) => {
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
					onSave({
						name: trimmed,
						tone,
						icon,
						days
					}, unchanged && habit ? {
						name: habit.name,
						nameAr: habit.nameAr
					} : void 0);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1.5 text-sm font-medium",
						children: [
							t.nameLabel,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "field font-normal",
								value: name,
								maxLength: 48,
								placeholder: t.namePlaceholder,
								autoComplete: "off",
								"aria-invalid": nameError,
								onChange: (event) => {
									setName(event.target.value);
									if (event.target.value.trim()) setNameError(false);
								}
							}),
							nameError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-normal text-danger",
								role: "alert",
								children: t.nameError
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm font-medium",
							children: t.colorLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: TONE_IDS.map((id) => {
								const selected = tone === id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-tone": id,
									"aria-pressed": selected,
									"aria-label": toneLabel(id, lang),
									className: cn("grid size-11 place-items-center rounded-lg", selected && "ring-2 ring-primary ring-offset-2 ring-offset-card"),
									style: { background: "var(--tone)" },
									onClick: () => setTone(id),
									children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-on-tone" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sr-only",
										children: toneLabel(id, lang)
									})
								}, id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm font-medium",
							children: t.iconLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-5 gap-2",
							children: ICON_IDS.map((id) => {
								const Icon = ICONS[id];
								const selected = icon === id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": selected,
									"aria-label": iconLabel(id, lang),
									className: cn("grid h-11 place-items-center rounded-lg border text-foreground", selected ? "border-primary bg-background" : "border-border bg-card"),
									onClick: () => setIcon(id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
								}, id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "grid gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm font-medium",
								children: t.daysLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-7 gap-1",
								children: WEEKDAYS[lang].map((label, day) => {
									const selected = days.includes(day);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": selected,
										className: cn("h-11 rounded-lg text-xs font-medium", selected ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground"),
										onClick: () => toggleDay(day),
										children: label
									}, label);
								})
							}),
							daysError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-danger",
								role: "alert",
								children: t.daysError
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-1",
						children: [habit && onDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 rounded-lg px-2 text-sm font-medium text-danger",
							onClick: onDelete,
							children: t.delete
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 rounded-lg border border-border bg-card px-4 text-sm font-medium",
								onClick: () => onOpenChange(false),
								children: t.cancel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground",
								children: t.save
							})]
						})]
					})
				]
			})]
		})] })
	});
}
function isScheduled(habit, iso) {
	if (iso < habit.createdOn) return false;
	return habit.days.includes(weekday(iso));
}
function dayState(habit, dates, iso, today) {
	if (!isScheduled(habit, iso)) return "off";
	if (iso > today) return "future";
	return dates.includes(iso) ? "done" : "open";
}
/** Consecutive scheduled days done, ending today or yesterday if today is still open. */
function currentStreak(habit, dates, today) {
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
function bestStreak(habit, dates, today) {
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
		} else run = 0;
	}
	return best;
}
function rate(habit, dates, from, to, today) {
	const end = minIso(to, today);
	if (from > end) return {
		done: 0,
		scheduled: 0
	};
	const doneSet = new Set(dates);
	let done = 0;
	let scheduled = 0;
	for (const day of eachDate(from, end)) {
		if (!isScheduled(habit, day)) continue;
		scheduled += 1;
		if (doneSet.has(day)) done += 1;
	}
	return {
		done,
		scheduled
	};
}
function habitStats(habit, dates, today) {
	const weekStart = startOfWeek(today);
	return {
		current: currentStreak(habit, dates, today),
		best: bestStreak(habit, dates, today),
		week: rate(habit, dates, weekStart, addDays(weekStart, 6), today),
		month: rate(habit, dates, startOfMonth(today), endOfMonth(today), today),
		trail: eachDate(addDays(today, -13), today).map((date) => ({
			date,
			state: dayState(habit, dates, date, today)
		}))
	};
}
function overview(habits, checks, today, nameOf) {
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
	return {
		todayDone,
		todayTotal: todayItems.length,
		streak,
		streakName,
		weekDone,
		weekScheduled
	};
}
function percent(part) {
	if (part.scheduled === 0) return "–";
	return `${Math.round(part.done / part.scheduled * 100)}%`;
}
function buildSeed(today, _lang) {
	const createdOn = addDays(today, -27);
	const habits = [
		{
			id: "seed-walk",
			name: "Morning walk",
			nameAr: "مشي الصباح",
			tone: "sage",
			icon: "footprints",
			days: [
				0,
				1,
				2,
				3,
				4,
				5,
				6
			],
			createdOn
		},
		{
			id: "seed-read",
			name: "Read 20 minutes",
			nameAr: "قراءة 20 دقيقة",
			tone: "ink",
			icon: "book",
			days: [
				0,
				1,
				2,
				3,
				4,
				5,
				6
			],
			createdOn
		},
		{
			id: "seed-water",
			name: "Drink water",
			nameAr: "شرب الماء",
			tone: "sea",
			icon: "droplets",
			days: [
				0,
				1,
				2,
				3,
				4,
				5,
				6
			],
			createdOn
		},
		{
			id: "seed-workout",
			name: "Short workout",
			nameAr: "تمرين قصير",
			tone: "clay",
			icon: "dumbbell",
			days: [
				0,
				2,
				4,
				6
			],
			createdOn
		}
	];
	const checks = {
		"seed-walk": [],
		"seed-read": [],
		"seed-water": [],
		"seed-workout": []
	};
	for (let i = 27; i >= 1; i -= 1) {
		const date = addDays(today, -i);
		const day = weekday(date);
		if (i % 9 !== 0) checks["seed-walk"]?.push(date);
		if (i <= 3 || i > 4 && i % 4 !== 0) checks["seed-read"]?.push(date);
		if (i % 11 !== 0) checks["seed-water"]?.push(date);
		if ((day === 0 || day === 2 || day === 4 || day === 6) && i % 6 !== 0) checks["seed-workout"]?.push(date);
	}
	return {
		habits,
		checks
	};
}
function preferredLang() {
	if (typeof navigator === "undefined") return "en";
	return navigator.language.toLowerCase().startsWith("ar") ? "ar" : "en";
}
var memoryStorage = {
	getItem: () => null,
	setItem: () => {},
	removeItem: () => {}
};
var useHabitStore = create()(persist((set, get) => ({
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
			const next = current.includes(date) ? current.filter((item) => item !== date) : [...current, date].sort();
			return { checks: {
				...state.checks,
				[habitId]: next
			} };
		});
	},
	addHabit: (draft) => set((state) => ({ habits: [...state.habits, {
		id: crypto.randomUUID(),
		name: draft.name.trim(),
		tone: draft.tone,
		icon: draft.icon,
		days: [...draft.days].sort((a, b) => a - b),
		createdOn: todayIso()
	}] })),
	updateHabit: (id, draft, keepNames) => set((state) => ({ habits: state.habits.map((habit) => habit.id === id ? {
		...habit,
		name: keepNames?.name ?? draft.name.trim(),
		nameAr: keepNames?.nameAr,
		tone: draft.tone,
		icon: draft.icon,
		days: [...draft.days].sort((a, b) => a - b)
	} : habit) })),
	deleteHabit: (id) => set((state) => {
		const rest = { ...state.checks };
		delete rest[id];
		return {
			habits: state.habits.filter((habit) => habit.id !== id),
			checks: rest
		};
	}),
	ensureSeed: () => {
		if (get().initialized) return;
		const lang = preferredLang();
		set({
			...buildSeed(todayIso(), lang),
			lang,
			initialized: true,
			calendar: "week"
		});
	}
}), {
	name: "silsila.v1",
	storage: createJSONStorage(() => typeof window === "undefined" ? memoryStorage : localStorage),
	partialize: (state) => ({
		habits: state.habits,
		checks: state.checks,
		lang: state.lang,
		calendar: state.calendar,
		initialized: state.initialized
	})
}));
function Mark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "size-5 shrink-0 text-primary",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "9",
			cy: "12",
			r: "5",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "15",
			cy: "12",
			r: "5",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75"
		})]
	});
}
function HabitApp() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const persist = useHabitStore.persist;
		const finish = () => {
			useHabitStore.getState().ensureSeed();
			setReady(true);
		};
		const unsub = persist.onFinishHydration(finish);
		if (persist.hasHydrated()) finish();
		return unsub;
	}, []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShellSkeleton, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tracker, {});
}
function ShellSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen max-w-3xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton h-8 w-40 rounded-lg" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton h-20 rounded-3xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton h-20 rounded-3xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton h-20 rounded-3xl" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton mt-6 h-16 rounded-2xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton mt-2 h-16 rounded-2xl" })
		]
	});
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
	const [today, setToday] = (0, import_react.useState)(todayIso);
	const [anchor, setAnchor] = (0, import_react.useState)(todayIso);
	const [selected, setSelected] = (0, import_react.useState)(todayIso);
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [deleteId, setDeleteId] = (0, import_react.useState)(null);
	const panelRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		document.documentElement.lang = lang;
		document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
		document.title = lang === "ar" ? "سلسلة" : "Silsila";
	}, [lang]);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => {
			const next = todayIso();
			setToday((prev) => prev === next ? prev : next);
		}, 3e4);
		return () => window.clearInterval(id);
	}, []);
	const t = copy(lang);
	const nameOf = (habit) => habitName(habit, lang);
	const summary = overview(habits, checks, today, nameOf);
	const editing = habits.find((habit) => habit.id === editingId) ?? null;
	const deleting = habits.find((habit) => habit.id === deleteId) ?? null;
	const sample = habits.length > 0 && habits.every((habit) => habit.id.startsWith("seed-"));
	const remaining = summary.todayTotal - summary.todayDone;
	const weekPct = summary.weekScheduled === 0 ? "–" : `${Math.round(summary.weekDone / summary.weekScheduled * 100)}%`;
	const weekStart = startOfWeek(anchor);
	const weekDays = eachDate(weekStart, addDays(weekStart, 6));
	const monthStart = startOfMonth(anchor);
	const viewingCurrent = calendar === "week" ? weekStart === startOfWeek(today) : monthStart === startOfMonth(today);
	const earliest = habits.reduce((min, habit) => habit.createdOn < min ? habit.createdOn : min, today);
	const prevDisabled = calendar === "week" ? addDays(weekStart, -1) < addDays(startOfWeek(earliest), -7) : monthStart <= startOfMonth(earliest);
	const nextDisabled = calendar === "week" ? startOfWeek(addDays(anchor, 7)) > startOfWeek(today) : startOfMonth(shiftMonth(anchor, 1)) > startOfMonth(today);
	function go(delta) {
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
	function selectDay(iso) {
		setSelected(iso);
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		requestAnimationFrame(() => {
			panelRef.current?.scrollIntoView({
				block: "nearest",
				behavior: reduce ? "auto" : "smooth"
			});
		});
	}
	function saveHabit(draft, keepNames) {
		if (editing) updateHabit(editing.id, draft, keepNames);
		else addHabit(draft);
		setCreating(false);
		setEditingId(null);
	}
	function askDelete(id) {
		setCreating(false);
		setEditingId(null);
		setDeleteId(id);
	}
	const todayHabits = habits.filter((habit) => isScheduled(habit, today));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "enter min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-border bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: t.appName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted",
								children: t.tagline
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-full border border-border bg-card p-1",
								role: "group",
								"aria-label": t.langLabel,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangButton, {
									active: lang === "en",
									onClick: () => setLang("en"),
									children: "EN"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangButton, {
									active: lang === "ar",
									onClick: () => setLang("ar"),
									children: "عربي"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground sm:hidden",
								"aria-label": t.newHabit,
								onClick: () => setCreating(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "hidden h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground sm:inline-flex",
								onClick: () => setCreating(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), t.newHabit]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-3xl px-4 pb-16 pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: t.todayLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display mt-1 text-3xl font-medium leading-tight",
						children: formatLongDate(today, lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 border-s-2 border-primary ps-3 text-sm",
						children: t.message(remaining, summary.todayTotal)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-5 grid grid-cols-3 gap-2",
						"aria-label": t.summary,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								label: t.todayLabel,
								value: summary.todayTotal === 0 ? "–" : t.fraction(summary.todayDone, summary.todayTotal),
								caption: t.leftCaption(remaining, summary.todayTotal)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								label: t.streakLabel,
								value: String(summary.streak),
								caption: summary.streakName || t.noStreak
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								label: t.weekLabel,
								value: weekPct,
								caption: summary.weekScheduled ? t.fraction(summary.weekDone, summary.weekScheduled) : "–"
							})
						]
					}),
					sample ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-xs text-subtle",
						children: t.sampleNote
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-8",
						"aria-labelledby": "today-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "today-heading",
							className: "text-sm font-medium text-muted",
							children: t.todayHeading
						}), habits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							title: t.emptyTitle,
							body: t.emptyBody,
							action: t.newHabit,
							onAdd: () => setCreating(true)
						}) : todayHabits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: t.restDay
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid gap-2",
							children: todayHabits.map((habit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HabitRow, {
								habit,
								lang,
								done: (checks[habit.id] ?? []).includes(today),
								date: today,
								streak: habitStats(habit, checks[habit.id] ?? [], today).current,
								onToggle: () => toggleCheck(habit.id, today),
								onEdit: () => setEditingId(habit.id),
								onDelete: () => askDelete(habit.id)
							}, habit.id))
						})]
					}),
					habits.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-8",
						"aria-labelledby": "calendar-heading",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "calendar-heading",
									className: "text-sm font-medium text-muted",
									children: t.calendarHeading
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex rounded-full border border-border bg-card p-1",
									role: "group",
									"aria-label": t.calendarHeading,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangButton, {
										active: calendar === "week",
										onClick: () => setCalendar("week"),
										children: t.week
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangButton, {
										active: calendar === "month",
										onClick: () => setCalendar("month"),
										children: t.month
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 rounded-3xl border border-border bg-card p-3 sm:p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconNav, {
												label: t.previous,
												disabled: prevDisabled,
												onClick: () => go(-1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4 rtl:rotate-180" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "truncate text-sm font-medium",
													children: calendar === "week" ? t.weekRange(weekStart, addDays(weekStart, 6)) : formatMonth(anchor, lang)
												}), viewingCurrent ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "mt-0.5 text-xs font-medium text-primary",
													onClick: jumpToday,
													children: t.jumpToday
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconNav, {
												label: t.next,
												disabled: nextDisabled,
												onClick: () => go(1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 rtl:rotate-180" })
											})
										]
									}),
									calendar === "week" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeekGrid, {
										habits,
										checks,
										days: weekDays,
										today,
										lang,
										onToggle: toggleCheck
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthGrid, {
										habits,
										checks,
										anchor,
										today,
										selected,
										lang,
										onSelect: selectDay
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-xs text-subtle",
										children: calendar === "week" ? t.tapHint : t.selectHint
									})
								]
							}),
							calendar === "month" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: panelRef,
								className: "mt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPanel, {
									date: selected <= today ? selected : selected,
									today,
									habits,
									checks,
									lang,
									onToggle: toggleCheck
								})
							}) : null
						]
					}) : null,
					habits.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-8",
						"aria-labelledby": "stats-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "stats-heading",
							className: "text-sm font-medium text-muted",
							children: t.statsHeading
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 grid gap-3 sm:grid-cols-2",
							children: habits.map((habit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsCard, {
								habit,
								dates: checks[habit.id] ?? [],
								today,
								lang
							}, habit.id))
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "mt-10 text-center text-xs text-subtle",
						children: t.savedLocal
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HabitDialog, {
				open: creating || Boolean(editing),
				lang,
				habit: editing,
				onOpenChange: (open) => {
					if (!open) {
						setCreating(false);
						setEditingId(null);
					}
				},
				onSave: saveHabit,
				onDelete: editing ? () => askDelete(editing.id) : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: Boolean(deleting),
				onOpenChange: (open) => !open && setDeleteId(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, { className: "overlay fixed inset-0 z-40 bg-foreground/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, {
					className: "modal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, {
							className: "text-lg font-medium",
							children: t.deleteTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, {
							className: "mt-2 text-sm text-muted",
							children: t.deleteBody(deleting ? nameOf(deleting) : "")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
								className: "h-11 rounded-lg border border-border bg-card px-4 text-sm font-medium",
								children: t.cancel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
								className: "h-11 rounded-lg bg-danger px-4 text-sm font-medium text-on-tone",
								onClick: () => {
									if (deleteId) deleteHabit(deleteId);
									setDeleteId(null);
								},
								children: t.delete
							})]
						})
					]
				})] })
			})
		]
	});
}
function LangButton({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": active,
		className: cn("h-9 rounded-full px-3 text-sm font-medium", active ? "bg-primary text-primary-foreground" : "text-muted"),
		onClick,
		children
	});
}
function IconNav({ label, disabled, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "grid size-11 shrink-0 place-items-center rounded-lg border border-border disabled:opacity-40",
		"aria-label": label,
		disabled,
		onClick,
		children
	});
}
function StatCard({ label, value, caption }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 rounded-3xl border border-border bg-card p-3 sm:p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-xs text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 truncate text-2xl font-medium tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-xs text-subtle",
				children: caption
			})
		]
	});
}
function EmptyState({ title, body, action, onAdd }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 rounded-3xl border border-dashed border-border px-6 py-10 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg font-medium",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-2 max-w-sm text-sm text-muted",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground",
				onClick: onAdd,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), action]
			})
		]
	});
}
function HabitRow({ habit, lang, done, date, streak, onToggle, onEdit, onDelete }) {
	const t = copy(lang);
	const name = habitName(habit, lang);
	const Icon = ICONS[habit.icon];
	const state = done ? t.stateDone : t.stateOpen;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-center gap-2 rounded-2xl border border-border bg-card p-2 sm:gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"data-tone": habit.tone,
				"data-on": done ? "1" : "0",
				className: "tone-check shrink-0",
				"aria-pressed": done,
				"aria-label": t.check(name, formatLongDate(date, lang), state),
				onClick: onToggle,
				children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					className: "size-4",
					strokeWidth: 2.5
				}) : null
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-tone": habit.tone,
				className: "tone-tile grid size-10 shrink-0 place-items-center rounded-lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate font-medium",
					children: name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "truncate text-xs text-muted",
					children: [
						scheduleLabel(habit.days, lang),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-1 text-subtle",
							children: "·"
						}),
						lang === "ar" ? `سلسلة ${streak}` : `${streak}-day streak`
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowMenu, {
				label: `${t.actions}: ${name}`,
				editLabel: t.edit,
				deleteLabel: t.delete,
				onEdit,
				onDelete
			})
		]
	});
}
function RowMenu({ label, editLabel, deleteLabel, onEdit, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		className: "grid size-11 shrink-0 place-items-center rounded-lg text-muted",
		"aria-label": label,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-4" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		sideOffset: 6,
		className: "z-50 min-w-40 rounded-xl border border-border bg-card p-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			className: "flex h-11 items-center gap-2 rounded-lg px-3 text-sm outline-none data-highlighted:bg-background",
			onSelect: onEdit,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), editLabel]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			className: "flex h-11 items-center gap-2 rounded-lg px-3 text-sm text-danger outline-none data-highlighted:bg-background",
			onSelect: onDelete,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), deleteLabel]
		})]
	}) })] });
}
function WeekGrid({ habits, checks, days, today, lang, onToggle }) {
	const t = copy(lang);
	const labels = WEEKDAYS[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-7 gap-1",
				children: days.map((date, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("flex flex-col items-center pb-1 text-xs", date === today ? "font-medium text-foreground" : "text-subtle"),
					children: [labels[index], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("mt-1 size-1 rounded-full", date === today ? "bg-primary" : "bg-transparent") })]
				}, date))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3",
				children: habits.map((habit) => {
					const name = habitName(habit, lang);
					const dates = checks[habit.id] ?? [];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex min-w-0 items-center gap-2 text-sm font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-tone": habit.tone,
								className: "size-2 shrink-0 rounded-full",
								style: { background: "var(--tone)" }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-7 gap-1",
							children: days.map((date) => {
								const state = dayState(habit, dates, date, today);
								const disabled = state === "off" || state === "future";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-tone": habit.tone,
									"data-state": state,
									className: "day-cell",
									disabled,
									"aria-pressed": state === "done",
									"aria-label": t.check(name, formatLongDate(date, lang), stateLabel(state, lang)),
									onClick: () => onToggle(habit.id, date),
									children: state === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: "size-4",
										strokeWidth: 2.5
									}) : null
								}, date);
							})
						})]
					}, habit.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid grid-cols-7 gap-1",
				children: days.map((date) => {
					if (date > today) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-center text-xs text-subtle",
						children: "–"
					}, date);
					let scheduled = 0;
					let done = 0;
					for (const habit of habits) {
						if (!isScheduled(habit, date)) continue;
						scheduled += 1;
						if ((checks[habit.id] ?? []).includes(date)) done += 1;
					}
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-center text-xs tabular-nums text-subtle",
						children: scheduled ? `${done}/${scheduled}` : "–"
					}, date);
				})
			})
		]
	});
}
function MonthGrid({ habits, checks, anchor, today, selected, lang, onSelect }) {
	const t = copy(lang);
	const labels = WEEKDAYS[lang];
	const weeks = monthMatrix(anchor);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-7 gap-1",
			children: [labels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pb-1 text-center text-xs text-subtle",
				children: label
			}, label)), weeks.flat().map((date, index) => {
				if (!date) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}, `pad-${index}`);
				const scheduled = habits.filter((habit) => isScheduled(habit, date));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "month-cell",
					"data-selected": date === selected ? "1" : "0",
					"data-today": date === today ? "1" : "0",
					"aria-pressed": date === selected,
					"aria-label": t.selectDay(formatLongDate(date, lang)),
					onClick: () => onSelect(date),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-xs tabular-nums", date === today ? "font-medium" : "text-muted"),
						children: Number(date.slice(-2))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-auto flex flex-wrap gap-0.5",
						children: scheduled.slice(0, 6).map((habit) => {
							const state = dayState(habit, checks[habit.id] ?? [], date, today);
							const on = state === "done";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-tone": habit.tone,
								"data-on": on ? "1" : "0",
								"data-future": state === "future" ? "1" : "0",
								className: "tick"
							}, habit.id);
						})
					})]
				}, date);
			})]
		})
	});
}
function DayPanel({ date, today, habits, checks, lang, onToggle }) {
	const t = copy(lang);
	const future = date > today;
	const scheduled = habits.filter((habit) => isScheduled(habit, date));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-medium",
				"aria-live": "polite",
				children: formatLongDate(date, lang)
			}),
			future ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: t.futureNote
			}) : null,
			!future && scheduled.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: t.restDay
			}) : null,
			scheduled.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-2",
				children: scheduled.map((habit) => {
					const done = (checks[habit.id] ?? []).includes(date);
					const name = habitName(habit, lang);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-tone": habit.tone,
							"data-on": done ? "1" : "0",
							className: "tone-check",
							disabled: future,
							"aria-pressed": done,
							"aria-label": t.check(name, formatLongDate(date, lang), done ? t.stateDone : t.stateOpen),
							onClick: () => onToggle(habit.id, date),
							children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-4",
								strokeWidth: 2.5
							}) : null
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 truncate text-sm font-medium",
							children: name
						})]
					}, habit.id);
				})
			}) : null
		]
	});
}
function StatsCard({ habit, dates, today, lang }) {
	const t = copy(lang);
	const stats = habitStats(habit, dates, today);
	const Icon = ICONS[habit.icon];
	const name = habitName(habit, lang);
	const doneTrail = stats.trail.filter((bit) => bit.state === "done").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-3xl border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-tone": habit.tone,
					className: "tone-tile grid size-10 shrink-0 place-items-center rounded-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "truncate font-medium",
						children: name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-xs text-muted",
						children: scheduleLabel(habit.days, lang)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: t.streakLabel,
						value: String(stats.current),
						caption: t.best(stats.best)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: t.weekLabel,
						value: percent(stats.week),
						caption: stats.week.scheduled ? t.fraction(stats.week.done, stats.week.scheduled) : "–"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: t.monthLabel,
						value: percent(stats.month),
						caption: stats.month.scheduled ? t.fraction(stats.month.done, stats.month.scheduled) : "–"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex gap-1",
				role: "img",
				"aria-label": t.trail(doneTrail),
				children: stats.trail.map((bit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-tone": habit.tone,
					"data-state": bit.state,
					className: "trail-bit"
				}, bit.date))
			})
		]
	});
}
function Metric({ label, value, caption }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-xs text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-xl font-medium tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-xs tabular-nums text-subtle",
				children: caption
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HabitApp, {});
}
//#endregion
export { Home as component };
