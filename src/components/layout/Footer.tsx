import Link from "next/link";
import { navLinks, restaurant } from "@/data/restaurant";

/**
 * Lucide no longer ships brand icons, so these are minimal inline SVGs in
 * the same 24x24 stroke style.
 */
function SocialIcon({ label }: { label: string }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  } as const;

  if (label === "Facebook") {
    return (
      <svg {...common}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (label === "YouTube") {
    return (
      <svg {...common}>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold tracking-[0.22em] text-white">
            NOIR <span className="text-gold">TABLE</span>
          </p>
          <p className="mt-2 text-[10px] font-medium tracking-[0.34em] text-muted uppercase">
            Restaurant &amp; Café
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            {restaurant.description}
          </p>
          <ul className="mt-6 flex gap-3" aria-label="Social media (demo links)">
            {restaurant.socials.map((social) => {
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${restaurant.name} on ${social.label} (demo link)`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-gold hover:text-gold"
                  >
                    <SocialIcon label={social.label} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            Explore
          </h3>
          <ul className="mt-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.sectionId}>
                <Link
                  href={`/${link.href}`}
                  className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#reservation"
                className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-gold"
              >
                Reserve a Table
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            Contact
          </h3>
          <address className="mt-5 flex flex-col gap-3 text-sm leading-relaxed text-muted not-italic">
            <p>{restaurant.contact.address}</p>
            <a
              href={restaurant.contact.phoneHref}
              className="inline-flex min-h-11 items-center transition-colors hover:text-gold"
            >
              {restaurant.contact.phoneDisplay} (demo)
            </a>
            <a
              href={restaurant.contact.emailHref}
              className="inline-flex min-h-11 items-center break-all transition-colors hover:text-gold"
            >
              {restaurant.contact.email}
            </a>
          </address>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            Opening Hours
          </h3>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Monday – Thursday
            <br />
            <span className="text-white">12:00 PM – 11:00 PM</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Friday – Sunday
            <br />
            <span className="text-white">12:00 PM – 12:00 AM</span>
          </p>
          <p className="mt-3 text-xs text-muted">Sample hours for demonstration.</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-muted sm:px-8">
          <p>
            © {new Date().getFullYear()} {restaurant.name}. Demonstration website
            — sample content.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
