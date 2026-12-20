import Image from "next/image";
import {
  Armchair,
  CakeSlice,
  DoorClosed,
  Presentation,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/layout/SectionHeading";

const features = [
  {
    icon: Armchair,
    title: "Comfortable Dining",
    text: "A calm, elegant room with space to settle in — no rush, no noise.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    text: "Generous tables and a menu with something for every generation.",
  },
  {
    icon: DoorClosed,
    title: "Private Dining",
    text: "A quieter corner for family gatherings and small celebrations. (Demo feature — owners can remove this card.)",
  },
  {
    icon: CakeSlice,
    title: "Special Occasions",
    text: "Birthdays and anniversaries marked with a table set just for you.",
  },
  {
    icon: Presentation,
    title: "Beautifully Presented",
    text: "Every plate finished by hand and served as carefully as it was cooked.",
  },
] as const;

export default function Experience() {
  return (
    <section id="experience" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Experience"
          title="An Evening, Considered."
          description="Good food is only half the visit. The room, the pace and the presentation complete it."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="relative min-h-80 overflow-hidden rounded-2xl border border-line lg:col-span-7 lg:min-h-[520px]">
            <Image
              src="/images/private-dining.jpg"
              alt="Long dining table set for a group in a moody, elegant room"
              fill
              sizes="(max-width: 1024px) 100vw, 680px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-noir/85 px-6 py-5 sm:px-8">
              <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">
                Gather Together
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-white">
                Long tables, unhurried evenings
              </p>
            </div>
          </div>

          <div className="relative min-h-80 overflow-hidden rounded-2xl border border-line lg:col-span-5 lg:min-h-[520px]">
            <Image
              src="/images/chef-plating.jpg"
              alt="Chef carefully plating a dish under a warm copper lamp"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-noir/85 px-6 py-5 sm:px-8">
              <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">
                From the Kitchen
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-white">
                Finished by hand, plate by plate
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className={`rounded-2xl border border-line bg-noir p-7 transition-colors duration-300 hover:border-gold/60 ${
                index === features.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold">
                <feature.icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-2xl border border-gold/50 bg-noir p-7">
            <p className="font-display text-xl leading-snug font-semibold text-white">
              Planning a family dinner or a small celebration?
            </p>
            <a
              href="#reservation"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-white"
            >
              Reserve your table →
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
