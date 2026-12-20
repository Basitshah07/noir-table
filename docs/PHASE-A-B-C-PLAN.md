# NOIR TABLE — Phase A/B/C Plan

Project 01: Restaurant & Café Website (frontend demo, commercial sales asset)
Status key: DONE = tested evidence, PARTIAL, BLOCKED, NOT DONE.

## Phase A — SRS analysis

No existing project in workspace; fresh build. Stack per SRS §8: Next.js + TypeScript
+ Tailwind CSS + Lucide icons + React state. No backend, no database, no payments.
All business data (menu, hours, contact, testimonials) is editable sample data in
`src/data/`, clearly labelled as demonstration content where the SRS requires it
(testimonials §5.8, contact §5.11, hours §5.9, reservation §5.10).

### Requirement checklist (all NOT DONE until tested evidence exists)

Navigation (§5.1): logo left → home; Home/About/Menu/Gallery/Contact; active-section
highlight; Reservation button; mobile hamburger; sticky after scroll; smooth scroll;
mobile menu closes on selection.
Hero (§5.2): full-width photo, dark overlay, "WELCOME TO NOIR TABLE",
"An Experience Beyond Dining.", supporting copy, Explore Our Menu + Reserve a Table
CTAs, subtle entrance animation, mobile crop, readable at all sizes.
About (§5.3): story + food philosophy, interior/chef image, "More Than Just a Meal.",
Fresh Ingredients / Expertly Crafted / Memorable Experiences, 2-col → stacked.
Signature dishes (§5.4): 6 dishes (steak, alfredo, burger, margherita, lava cake,
mocktail), image/name/description/price/category, hover zoom, consistent aspect
ratio, no invented allergen/dietary certifications.
Complete menu (§5.5): 7 categories (Starters, Main Course, Burgers, Pasta, Pizza,
Desserts, Beverages), client-side filtering without refresh, active category state,
item cards with name/description/price, images where appropriate, empty state.
Experience (§5.6): dining environment, family-friendly, private dining, special
occasions, presentation — photography + short copy, no unconfirmed service claims
beyond labelled demo content.
Gallery (§5.7): ≥6 images (food/interior/atmosphere), responsive grid, hover effect,
lightbox with next/prev/close, Escape key, background scroll lock.
Testimonials (§5.8): 3 clearly-labelled sample testimonials, name/review/stars.
Opening hours (§5.9): Mon–Sun schedule, lunch/dinner where applicable, current-day
highlight from visitor's local date, closed-day indicator supported in data + UI.
Reservation (§5.10): name/email/phone/date/time/guests/special requests; required,
email and phone validation; past dates prevented; guest count; clear inline errors;
success state that states plainly this is a frontend demo — nothing is sent or
confirmed without a backend.
Location/contact (§5.11): labelled demo address/phone/email, map embed or preview,
Get Directions link, contact CTA.
Footer (§5.12): logo, description, nav, contact, hours, social links, copyright,
Privacy Policy + Terms (real routes, not dead links).
UX (§6): smooth scroll, consistent buttons, hover/focus states, accessible labels,
keyboard access, contrast, no horizontal overflow, feedback on every interaction.
Responsive (§7 + master instruction): verify 320/375/430/768/1024/1440 px.
Technical (§8): reusable components, organised folders, minimal dependencies,
optimised images, semantic HTML, SEO + Open Graph metadata, favicon.
Acceptance (§9): all links work, filtering works, form validation works, lightbox
works, mobile nav works, responsive, no broken images, no console errors, no
horizontal scroll, deployed public demo URL.

## Ambiguities and proposed defaults (changeable at review, before Phase D)

1. Currency: SRS gives no currency. Default PKR (Pakistani restaurant owners are the
   sales target), sample prices in one data file, easy to swap.
2. Location: default clearly-labelled demo address in Islamabad with a Google Maps
   embed + directions link; owner replaces with real address.
3. Opening hours: default Mon–Thu 12:00–23:00, Fri–Sun 12:00–00:00, no closed day;
   data model supports a closed day and the UI shows it if set.
4. Private dining (§5.6 "if offered"): included as a labelled demo feature card the
   owner can remove; no other unconfirmed services claimed.
5. Social links: link to the platforms (new tab) as demo placeholders until real
   handles exist — no dead "#" links anywhere.
6. Menu depth: 4 items per category (28 items). Signature dishes carry the large
   photography; complete-menu cards use a category image + refined text cards so the
   page stays fast on mobile data.
7. Reservation success copy: "Demo only — your request was not sent to the
   restaurant." plus a call-to-reserve CTA using the demo phone number.

## Phase B — Architecture

```
src/
  app/            layout.tsx (fonts, metadata), page.tsx, privacy/, terms/,
                  globals.css, icon.svg (favicon)
  components/
    layout/       Navbar, Footer, SectionHeading
    sections/     Hero, About, SignatureDishes, Menu, Experience, Gallery,
                  Testimonials, OpeningHours, Reservation, LocationContact
    ui/           Button, DishCard, Lightbox, FormField, StarRating
  data/           restaurant.ts (brand/contact/hours/socials), menu.ts,
                  gallery.ts, testimonials.ts
  lib/            validation.ts (pure, testable), format.ts
public/images/    downloaded, optimised photos (no hotlinking)
```

State: React only — mobile menu, active section (IntersectionObserver), menu
category, lightbox index + scroll lock, reservation form + errors + success,
current day. No state library, no animation library; CSS transitions + one subtle
hero entrance, respecting prefers-reduced-motion.

Images: relevant food/interior photography downloaded into the project from a
licence-clear source, verified loading, descriptive alt text, consistent aspect
ratios, next/image optimisation. No random stock, no broken remote links.

## Phase C — Design system

- Colours exactly per SRS §3.2: bg #111111, surface #1B1B1B, text #FFFFFF,
  secondary #B8B8B8, accent gold #C9A96E, border #333333. Gold used sparingly:
  labels, rules, prices, primary button (dark text on gold for contrast).
- Type: Playfair Display headings, DM Sans body/buttons (next/font, self-hosted at
  build). Generous line-height, letter-spaced uppercase eyebrow labels.
- Layout: max width ~1200px, consistent section padding, varied section layouts
  (split hero/about, card grid, editorial menu list, masonry-style gallery) so no
  two sections look identical. No excessive gradients/glassmorphism; dark overlay
  only where text sits on photography.
- Components: pill/rectangular premium buttons with hover + visible focus ring,
  cards with 1px #333 border and consistent radius, sticky nav that gains a solid
  background after scroll.

## Testing plan (Phase G)

npm run build, TypeScript, lint; run production build and inspect in a real
browser: console errors, every nav/CTA/footer link, menu filtering incl. empty
state, lightbox keyboard flow, form validation cases (empty, bad email/phone, past
date, valid submit), screenshots + overflow check at 320/375/430/768/1024/1440.

## Deployment (Phase I) — decision needed before Phase I, not now

Site is fully static-capable (no backend), so two free routes:
A) Vercel — best fit for Next.js; Vercel connector is not connected yet, so one
   owner-only connect step by Basit, then Muse deploys and verifies the live URL.
B) GitHub Pages via static export — uses his existing GitHub; repo creation is an
   owner/browser step (GitHub App cannot create repos), then Muse pushes and
   verifies. Custom domain/HTTPS handled by the platform on both routes.
No card, no paid plan on either route; confirm current free-tier terms at deploy
time before any step that could charge.
