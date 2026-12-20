import Image from "next/image";
import { ChefHat, Leaf, Sparkles } from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";

const highlights = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    text: "Produce and proteins sourced fresh, prepared in-house every day.",
  },
  {
    icon: ChefHat,
    title: "Expertly Crafted",
    text: "Every plate is seasoned, seared and finished with care by our kitchen team.",
  },
  {
    icon: Sparkles,
    title: "Memorable Experiences",
    text: "A calm, elegant room made for family dinners and special occasions.",
  },
] as const;

export default function About() {
  return (
    <section id="about" className="bg-noir py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -top-4 -left-4 hidden h-full w-full rounded-2xl border border-gold/40 sm:block"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/about-interior.jpg"
              alt="Warm, elegant restaurant interior with set dining tables"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="More Than Just a Meal."
          />
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            <p>
              NOIR TABLE began with a simple belief: a great restaurant is remembered
              for how it made people feel, not only for what was on the plate. From
              the first greeting to the last sip of coffee, every detail is considered.
            </p>
            <p>
              Our food philosophy is honest and unhurried — fresh ingredients, classic
              techniques and flavours that respect the produce. No shortcuts, no noise;
              just cooking done properly, served in a room designed to slow you down.
            </p>
          </div>

          <ul className="mt-10 space-y-6">
            {highlights.map((highlight) => (
              <li key={highlight.title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold">
                  <highlight.icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {highlight.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{highlight.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
