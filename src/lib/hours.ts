import { openingHours, type DayHours } from "@/data/restaurant";

/** Minutes since midnight for an "HH:MM" string; midnight close counts as 24:00. */
export function timeToMinutes(time: string, isClose = false): number {
  const [hours, minutes] = time.split(":").map(Number);
  if (isClose && hours === 0 && minutes === 0) return 24 * 60;
  return hours * 60 + minutes;
}

/** Monday-first index (0 = Monday) for a JS Date. */
export function mondayFirstIndex(date: Date): number {
  return (date.getDay() + 6) % 7;
}

export function hoursForDate(date: Date): DayHours {
  return openingHours[mondayFirstIndex(date)];
}

export type OpenStatus =
  | { state: "open"; closesAt: string }
  | { state: "closed"; opensAt: string | null; opensDay: string | null };

/** Whether the restaurant is open at `now`, using the visitor's local time. */
export function getOpenStatus(now: Date): OpenStatus {
  const today = hoursForDate(now);
  const minutesNow = now.getHours() * 60 + now.getMinutes();

  if (today.open && today.close) {
    const opens = timeToMinutes(today.open);
    const closes = timeToMinutes(today.close, true);
    if (minutesNow >= opens && minutesNow < closes) {
      return { state: "open", closesAt: today.close };
    }
    if (minutesNow < opens) {
      return { state: "closed", opensAt: today.open, opensDay: "today" };
    }
  }

  // Find the next day with opening hours.
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = openingHours[(mondayFirstIndex(now) + offset) % 7];
    if (next.open) {
      return {
        state: "closed",
        opensAt: next.open,
        opensDay: offset === 1 ? "tomorrow" : next.day,
      };
    }
  }
  return { state: "closed", opensAt: null, opensDay: null };
}
