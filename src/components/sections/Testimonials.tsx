import SectionHeading from "@/components/layout/SectionHeading";
import StarRating from "@/components/ui/StarRating";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Guest Words"
            title="What Guests Say"
            description="The kind of evenings we work to create, in our guests' own words."
          />
          <p className="rounded-full border border-gold/50 px-4 py-2 text-xs font-semibold tracking-wide text-gold uppercase">
            Sample reviews for demonstration
          </p>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.id}
              className="flex h-full flex-col rounded-2xl border border-line bg-noir p-8 transition-colors duration-300 hover:border-gold/60"
            >
              <StarRating rating={testimonial.rating} />
              <blockquote className="mt-5 flex-1 leading-relaxed text-muted">
                “{testimonial.review}”
              </blockquote>
              <footer className="mt-7 flex items-center gap-4 border-t border-line pt-6">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 font-display text-sm font-semibold tracking-wider text-gold"
                >
                  {testimonial.initials}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted">
                    {testimonial.context} · Sample review
                  </p>
                </div>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
