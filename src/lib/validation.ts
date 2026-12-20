import { formatTime } from "@/data/restaurant";
import { hoursForDate, timeToMinutes } from "@/lib/hours";

export type ReservationValues = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
};

export type ReservationErrors = Partial<
  Record<keyof ReservationValues, string>
>;

export const emptyReservation: ReservationValues = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  specialRequests: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Accepts Pakistani numbers: mobile 03xx-xxxxxxx / +92 3xx xxxxxxx and
 * landlines with area code, with spaces, dashes or brackets anywhere.
 */
export function isValidPakistaniPhone(phone: string): boolean {
  const compact = phone.replace(/[\s\-()]/g, "");
  return /^(\+92|0)3\d{9}$/.test(compact) || /^(\+92|0)\d{9,10}$/.test(compact);
}

/** Local "YYYY-MM-DD" for a Date, without timezone shifting. */
export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

/**
 * Pure reservation validation. Returns a map of field -> error message;
 * an empty object means the (demonstration) request is well-formed.
 */
export function validateReservation(
  values: ReservationValues,
  now: Date = new Date(),
): ReservationErrors {
  const errors: ReservationErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address, e.g. name@example.com.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!isValidPakistaniPhone(values.phone)) {
    errors.phone =
      "Please enter a valid Pakistani number, e.g. 0300 1234567 or +92 300 1234567.";
  }

  const reservationDate = values.date ? parseDateInput(values.date) : null;
  if (!values.date) {
    errors.date = "Please choose a reservation date.";
  } else if (!reservationDate) {
    errors.date = "Please choose a valid date.";
  } else if (values.date < toDateInputValue(now)) {
    errors.date = "Reservation date cannot be in the past.";
  }

  if (!values.time) {
    errors.time = "Please choose a reservation time.";
  } else if (!/^\d{2}:\d{2}$/.test(values.time)) {
    errors.time = "Please choose a valid time.";
  } else if (reservationDate && !errors.date) {
    const dayHours = hoursForDate(reservationDate);
    const minutes = timeToMinutes(values.time);
    if (!dayHours.open || !dayHours.close) {
      errors.time = `We are closed on ${dayHours.day}s — please choose another day.`;
    } else if (
      minutes < timeToMinutes(dayHours.open) ||
      minutes >= timeToMinutes(dayHours.close, true)
    ) {
      errors.time = `Please choose a time within opening hours (${formatTime(dayHours.open)} – ${formatTime(dayHours.close)}).`;
    } else if (
      values.date === toDateInputValue(now) &&
      minutes <= now.getHours() * 60 + now.getMinutes()
    ) {
      errors.time = "That time has already passed today — please choose a later time.";
    }
  }

  const guests = Number(values.guests);
  if (!values.guests || !Number.isInteger(guests) || guests < 1 || guests > 20) {
    errors.guests = "Please select between 1 and 20 guests.";
  }

  if (values.specialRequests.length > 500) {
    errors.specialRequests = "Please keep special requests under 500 characters.";
  }

  return errors;
}
