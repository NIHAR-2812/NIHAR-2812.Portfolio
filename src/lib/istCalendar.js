export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const WEEKDAY_LABELS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function getISTParts(date) {
  if (!date) return null;
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const map = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = Number(part.value);
    }
  }
  return {
    year: map.year,
    month: map.month - 1,
    day: map.day,
    hour: map.hour,
    minute: map.minute,
  };
}

export function formatLiveIST(date) {
  if (!date) return "Syncing IST clock...";
  const datePart = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })
    .format(date)
    .toUpperCase();
  return `${datePart} • ${timePart} IST`;
}

export function parseSlotMinutes(slot) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(slot);
  if (!match) return 0;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return hour * 60 + minute;
}

export function formatSelectedDate(selectedDate) {
  if (!selectedDate) return "";
  return `${MONTH_NAMES[selectedDate.month]} ${selectedDate.day}, ${selectedDate.year}`;
}

export function isISTDatePast(istToday, year, month, day) {
  if (!istToday) return true;
  if (year < istToday.year) return true;
  if (year > istToday.year) return false;
  if (month < istToday.month) return true;
  if (month > istToday.month) return false;
  return day < istToday.day;
}

export function getTomorrowIST(istToday) {
  if (!istToday) return null;
  const tomorrow = new Date(Date.UTC(istToday.year, istToday.month, istToday.day + 1));
  return {
    year: tomorrow.getUTCFullYear(),
    month: tomorrow.getUTCMonth(),
    day: tomorrow.getUTCDate(),
  };
}

export function getMonthGrid(viewYear, viewMonth) {
  if (viewYear === null || viewMonth === null) {
    return { prevPaddingDays: [], monthDays: [], nextPaddingDays: [] };
  }
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

  const prevPaddingDays = Array.from(
    { length: firstWeekday },
    (_, i) => prevMonthDays - firstWeekday + 1 + i
  );
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const trailingCount = (7 - ((firstWeekday + daysInMonth) % 7)) % 7;
  const nextPaddingDays = Array.from({ length: trailingCount }, (_, i) => i + 1);

  return { prevPaddingDays, monthDays, nextPaddingDays };
}
