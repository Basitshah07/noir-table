"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, restaurant } from "@/data/restaurant";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const linkClasses = (sectionId: string) =>
    `relative inline-flex min-h-11 items-center text-sm font-medium tracking-wide transition-colors duration-300 hover:text-gold ${
      activeSection === sectionId ? "text-gold" : "text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-line bg-noir/95"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          aria-label={`${restaurant.name} — back to home`}
          className="flex min-h-11 flex-col justify-center leading-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-display text-xl font-semibold tracking-[0.22em] text-white sm:text-2xl">
            NOIR <span className="text-gold">TABLE</span>
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-[0.34em] text-muted uppercase">
            Restaurant &amp; Café
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.sectionId}
              href={link.href}
              aria-current={activeSection === link.sectionId ? "true" : undefined}
              className={linkClasses(link.sectionId)}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute right-0 bottom-1.5 left-0 h-px bg-gold transition-transform duration-300 ${
                  activeSection === link.sectionId ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
          <a
            href="#reservation"
            className="inline-flex min-h-11 items-center rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-noir transition-colors duration-300 hover:bg-gold-dark"
          >
            Reserve a Table
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-noir px-5 pt-2 pb-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.sectionId} className="border-b border-line/60 last:border-b-0">
                <a
                  href={link.href}
                  aria-current={activeSection === link.sectionId ? "true" : undefined}
                  className={`block py-4 text-base font-medium tracking-wide transition-colors hover:text-gold ${
                    activeSection === link.sectionId ? "text-gold" : "text-white"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#reservation"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-noir transition-colors hover:bg-gold-dark"
            onClick={() => setMobileOpen(false)}
          >
            Reserve a Table
          </a>
        </nav>
      )}
    </header>
  );
}
