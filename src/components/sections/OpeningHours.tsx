"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import { formatTime, openingHours } from "@/data/restaurant";
import { getOpenStatus, mondayFirstIndex, type OpenStatus } from "@/lib/hours";

export default function OpeningHours() {
  // Computed after mount from the visitor's local time, so the server
  // render never disagrees with the browser (no hydration mismatch).
  const [todayIndex, setTodayIndex] = useState<number | null>(null);
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTodayIndex(mondayFirstIndex(now));
      setStatus(getOpenStatus(now));
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hours" className="bg-noir py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1200px] items-start gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Opening Hours"
            title="When to Find Us"
            description="Lunch from noon, dinner into the evening — and a little later on weekends. Sample hours for demonstration; a real owner edits them in one place."
          />
          <p
            aria-live="polite"
            className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Clock size={18} aria-hidden="true" className="text-gold" />
            {status === null && "Checking today's hours…"}
            {status?.state === "open" &&
              `Open now · closes ${formatTime(status.closesAt)}`}
            {status?.state === "closed" &&
              (status.opensAt && status.opensDay
                ? `Closed now · opens ${status.opensDay} at ${formatTime(status.opensAt)}`
                : "Closed")}
          </p>
        </div>

        <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface">
          <table className="w-full table-fixed text-left">
            <caption className="sr-only">
              Sample opening hours, Monday to Sunday
            </caption>
            <tbody>
              {openingHours.map((dayHours, index) => {
                const isToday = todayIndex === index;
                return (
                  <tr
                    key={dayHours.day}
                    aria-current={isToday ? "date" : undefined}
                    className={`border-b border-line last:border-b-0 ${
                      isToday ? "bg-gold/10" : ""
                    }`}
                  >
                    <th
                      scope="row"
                      className={`px-4 py-4 font-display text-[15px] font-semibold break-words sm:px-8 sm:text-base ${
                        isToday ? "text-gold" : "text-white"
                      }`}
                    >
                      {dayHours.day}
                      {isToday && (
                        <span className="ml-2 inline-block rounded-full sm:ml-3 bg-gold px-2.5 py-0.5 align-middle font-body text-[11px] font-bold tracking-wide text-noir uppercase">
                          Today
                        </span>
                      )}
                    </th>
                    <td
                      className={`px-4 py-4 text-right text-[13px] whitespace-nowrap sm:px-8 sm:text-base ${
                        isToday ? "font-semibold text-white" : "text-muted"
                      }`}
                    >
                      {dayHours.open && dayHours.close
                        ? `${formatTime(dayHours.open)} – ${formatTime(dayHours.close)}`
                        : "Closed"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
