/**
 * Editable sample business data for the NOIR TABLE demonstration website.
 * A real owner replaces these values with their own details; contact and
 * hours below are demonstration content, not a real business listing.
 */

export type DayHours = {
  day: string;
  /** 24-hour "HH:MM" opening time, or null when closed all day. */
  open: string | null;
  /** 24-hour "HH:MM" closing time; "00:00" means midnight. */
  close: string | null;
};

/** Monday-first sample opening hours (editable demonstration content). */
export const openingHours: DayHours[] = [
  { day: "Monday", open: "12:00", close: "23:00" },
  { day: "Tuesday", open: "12:00", close: "23:00" },
  { day: "Wednesday", open: "12:00", close: "23:00" },
  { day: "Thursday", open: "12:00", close: "23:00" },
  { day: "Friday", open: "12:00", close: "00:00" },
  { day: "Saturday", open: "12:00", close: "00:00" },
  { day: "Sunday", open: "12:00", close: "00:00" },
];

export const restaurant = {
  name: "NOIR TABLE",
  tagline: "An Experience Beyond Dining.",
  description:
    "A premium restaurant and café serving expertly crafted dishes in an elegant, welcoming dining room.",
  // Demonstration contact details — replace before any real launch.
  contact: {
    address: "Demo Address, F-7 Markaz, Islamabad",
    phoneDisplay: "+92 300 0000000",
    phoneHref: "tel:+923000000000",
    email: "hello@noirtable.example",
    emailHref: "mailto:hello@noirtable.example",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=F-7+Markaz+Islamabad",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=F-7+Markaz+Islamabad",
  },
  hoursSummary: "Open daily from 12:00 PM",
  hoursDetail: "Mon–Thu 12:00 PM – 11:00 PM · Fri–Sun 12:00 PM – 12:00 AM",
  // Demo placeholder links to the platforms until real handles exist.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
  isDemo: true,
} as const;

export const navLinks = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Menu", href: "#menu", sectionId: "menu" },
  { label: "Gallery", href: "#gallery", sectionId: "gallery" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

/** "12:00" -> "12:00 PM", "23:00" -> "11:00 PM", "00:00" -> "12:00 AM". */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}
