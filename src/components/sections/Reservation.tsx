"use client";

import { useRef, useState, type FormEvent } from "react";
import { CalendarCheck, Info, Phone } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import FormField, { inputClasses } from "@/components/ui/FormField";
import { formatTime, restaurant } from "@/data/restaurant";
import {
  emptyReservation,
  toDateInputValue,
  validateReservation,
  type ReservationErrors,
  type ReservationValues,
} from "@/lib/validation";

const fieldOrder: (keyof ReservationValues)[] = [
  "name",
  "email",
  "phone",
  "date",
  "time",
  "guests",
  "specialRequests",
];

export default function Reservation() {
  const [values, setValues] = useState<ReservationValues>(emptyReservation);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [submitted, setSubmitted] = useState<ReservationValues | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const today = toDateInputValue(new Date());

  const update = (field: keyof ReservationValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateReservation(values);
    setErrors(nextErrors);

    const firstErrorField = fieldOrder.find((field) => nextErrors[field]);
    if (firstErrorField) {
      formRef.current
        ?.querySelector<HTMLElement>(`#reservation-${firstErrorField}`)
        ?.focus();
      return;
    }
    setSubmitted(values);
  };

  const reset = () => {
    setValues(emptyReservation);
    setErrors({});
    setSubmitted(null);
  };

  const fieldProps = (field: keyof ReservationValues) => ({
    id: `reservation-${field}`,
    name: field,
    value: values[field],
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => update(field, event.target.value),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `reservation-${field}-error` : undefined,
    className: inputClasses(Boolean(errors[field])),
  });

  return (
    <section id="reservation" className="bg-noir py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1200px] items-start gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Reservations"
            title="Reserve a Table"
            description="Tell us when, and how many — we will keep the evening unhurried from there."
          />
          <div className="mt-8 flex gap-3 rounded-2xl border border-gold/50 bg-surface p-5">
            <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
            <p className="text-sm leading-relaxed text-muted">
              <strong className="text-white">Demonstration form.</strong> This
              website has no booking backend yet, so submitting does not send or
              confirm a reservation. A real launch connects this form to the
              restaurant&apos;s booking system — or guests simply call.
            </p>
          </div>
          <a
            href={restaurant.contact.phoneHref}
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            <Phone size={17} aria-hidden="true" />
            Call to Reserve · {restaurant.contact.phoneDisplay}
          </a>
          <p className="mt-4 text-sm text-muted">{restaurant.hoursDetail}</p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
          {submitted ? (
            <div aria-live="polite" className="flex flex-col items-start gap-5">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold">
                <CalendarCheck size={26} aria-hidden="true" />
              </span>
              <h3 className="font-display text-3xl font-semibold text-white">
                Thank you, {submitted.name.trim().split(" ")[0]}.
              </h3>
              <p className="leading-relaxed text-muted">
                Your demonstration request looks complete:{" "}
                <strong className="text-white">
                  {submitted.guests}{" "}
                  {Number(submitted.guests) === 1 ? "guest" : "guests"} on{" "}
                  {submitted.date} at {formatTime(submitted.time)}
                </strong>
                .
              </p>
              <p className="rounded-xl border border-gold/50 bg-noir p-4 text-sm leading-relaxed text-muted">
                <strong className="text-white">Demo only —</strong> this request
                was <strong className="text-white">not sent</strong> to the
                restaurant and no table has been confirmed. To reserve for real,
                please call {restaurant.contact.phoneDisplay}.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={restaurant.contact.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-noir transition-colors duration-300 hover:bg-gold-dark"
                >
                  <Phone size={17} aria-hidden="true" />
                  Call to Reserve
                </a>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-gold hover:text-gold"
                >
                  Make Another Reservation
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} noValidate onSubmit={handleSubmit}>
              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  id="reservation-name"
                  label="Your name"
                  required
                  error={errors.name}
                >
                  <input
                    {...fieldProps("name")}
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ayesha Khan"
                    required
                  />
                </FormField>

                <FormField
                  id="reservation-phone"
                  label="Phone number"
                  required
                  error={errors.phone}
                >
                  <input
                    {...fieldProps("phone")}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="0300 1234567"
                    required
                  />
                </FormField>

                <FormField
                  id="reservation-email"
                  label="Email address"
                  required
                  error={errors.email}
                >
                  <input
                    {...fieldProps("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    required
                  />
                </FormField>

                <FormField
                  id="reservation-guests"
                  label="Number of guests"
                  required
                  error={errors.guests}
                >
                  <select {...fieldProps("guests")} required>
                    {Array.from({ length: 20 }, (_, index) => index + 1).map(
                      (count) => (
                        <option key={count} value={count}>
                          {count} {count === 1 ? "guest" : "guests"}
                        </option>
                      ),
                    )}
                  </select>
                </FormField>

                <FormField
                  id="reservation-date"
                  label="Reservation date"
                  required
                  error={errors.date}
                >
                  <input
                    {...fieldProps("date")}
                    type="date"
                    min={today}
                    required
                  />
                </FormField>

                <FormField
                  id="reservation-time"
                  label="Reservation time"
                  required
                  error={errors.time}
                >
                  <input {...fieldProps("time")} type="time" required />
                </FormField>

                <div className="sm:col-span-2">
                  <FormField
                    id="reservation-specialRequests"
                    label="Special requests (optional)"
                    error={errors.specialRequests}
                  >
                    <textarea
                      {...fieldProps("specialRequests")}
                      rows={4}
                      maxLength={500}
                      placeholder="Window seat, birthday candle, wheelchair access…"
                      className={`${inputClasses(Boolean(errors.specialRequests))} resize-y`}
                    />
                  </FormField>
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-noir transition-colors duration-300 hover:bg-gold-dark sm:w-auto"
              >
                Request Reservation
              </button>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Demonstration only — submitting validates your details on this
                page; nothing is sent or confirmed without a booking backend.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
