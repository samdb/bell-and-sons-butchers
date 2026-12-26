import type { DayHours, WeekHours } from "@/content/site";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const londonParts = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** The calendar date and time of day in London for a given instant. */
export function londonNow(ms: number) {
  const parts = Object.fromEntries(
    londonParts.formatToParts(new Date(ms)).map((p) => [p.type, p.value]),
  );
  return {
    isoDate: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** "08:30" becomes "8:30am", "14:00" becomes "2pm". */
export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? "am" : "pm";
  return m === 0 ? `${hour}${suffix}` : `${hour}:${String(m).padStart(2, "0")}${suffix}`;
}

/** Calendar arithmetic on an ISO date, done in UTC so DST cannot shift it. */
function addDays(isoDate: string, days: number) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function weekday(isoDate: string) {
  return new Date(`${isoDate}T12:00:00Z`).getUTCDay();
}

function hoursOn(
  isoDate: string,
  week: WeekHours,
  exceptions: Record<string, DayHours>,
): DayHours {
  return isoDate in exceptions ? exceptions[isoDate] : week[weekday(isoDate)];
}

export type OpenStatus = { open: boolean; label: string };

export function openStatus(
  ms: number,
  week: WeekHours,
  exceptions: Record<string, DayHours> = {},
): OpenStatus {
  const { isoDate, minutes } = londonNow(ms);
  const today = hoursOn(isoDate, week, exceptions);

  if (today) {
    const [open, close] = today;
    if (minutes >= toMinutes(open) && minutes < toMinutes(close)) {
      return { open: true, label: `Open now until ${formatTime(close)}` };
    }
    if (minutes < toMinutes(open)) {
      return { open: false, label: `Closed. Opens ${formatTime(open)} today` };
    }
  }

  for (let offset = 1; offset <= 14; offset++) {
    const date = addDays(isoDate, offset);
    const hours = hoursOn(date, week, exceptions);
    if (hours) {
      const day = offset === 1 ? "tomorrow" : DAY_NAMES[weekday(date)];
      return { open: false, label: `Closed. Opens ${formatTime(hours[0])} ${day}` };
    }
  }

  return { open: false, label: "Closed" };
}
