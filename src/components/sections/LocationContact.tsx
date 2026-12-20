import Image from "next/image";
import { ExternalLink, Mail, MapPin, Navigation, Phone } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";
import { restaurant } from "@/data/restaurant";

const contactRows = [
  {
    icon: MapPin,
    label: "Address",
    value: restaurant.contact.address,
    href: restaurant.contact.directionsUrl,
    external: true,
  },
  {
    icon: Phone,
    label: "Phone (demo)",
    value: restaurant.contact.phoneDisplay,
    href: restaurant.contact.phoneHref,
    external: false,
  },
  {
    icon: Mail,
    label: "Email (demo)",
    value: restaurant.contact.email,
    href: restaurant.contact.emailHref,
    external: false,
  },
] as const;

export default function LocationContact() {
  return (
    <section id="contact" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Location & Contact"
          title="Find Your Way to Us"
          description="Demonstration contact details — a real restaurant replaces these with its own address, phone and email."
        />

        <div className="mt-14 grid min-w-0 gap-6 lg:grid-cols-12">
          {/*
            Location preview instead of a live map embed: the Google Maps
            embed was blocked in the build/test environment, and a preview
            always renders for owners viewing the demo. The buttons open the
            real Google Maps location and directions.
          */}
          <div className="relative min-h-80 min-w-0 overflow-hidden rounded-2xl border border-line lg:col-span-7 lg:min-h-[460px]">
            <Image
              src="/images/hero-interior.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 680px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-noir/70" aria-hidden="true" />
            <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 py-14 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-noir/80 text-gold">
                <MapPin size={28} aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase sm:tracking-[0.3em]">
                Location Preview · Demo Address
              </p>
              <p className="font-display text-3xl font-semibold text-white">
                F-7 Markaz, Islamabad
              </p>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                In the heart of the city — easy to reach for family dinners,
                quiet evenings and special occasions.
              </p>
              <a
                href={restaurant.contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-noir transition-colors duration-300 hover:bg-gold-dark"
              >
                <ExternalLink size={17} aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="flex min-w-0 flex-col rounded-2xl border border-line bg-noir p-6 sm:p-8 lg:col-span-5">
            <ul className="flex flex-col divide-y divide-line">
              {contactRows.map((row) => (
                <li key={row.label} className="flex gap-4 py-5 first:pt-0">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold">
                    <row.icon size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.24em] text-muted uppercase">
                      {row.label}
                    </p>
                    <a
                      href={row.href}
                      {...(row.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-1 flex min-h-11 items-center font-display text-lg font-semibold break-all text-white transition-colors hover:text-gold"
                    >
                      {row.value}
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <a
                href={restaurant.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-noir transition-colors duration-300 hover:bg-gold-dark"
              >
                <Navigation size={17} aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={restaurant.contact.phoneHref}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <Phone size={17} aria-hidden="true" />
                Call the Restaurant
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
