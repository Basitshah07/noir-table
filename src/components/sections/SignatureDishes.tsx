import SectionHeading from "@/components/layout/SectionHeading";
import DishCard from "@/components/ui/DishCard";
import { signatureDishes } from "@/data/menu";

export default function SignatureDishes() {
  return (
    <section id="signature" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="From Our Kitchen"
            title="Signature Dishes"
            description="The plates our guests come back for — crafted fresh to order, every day."
          />
          <p className="text-sm text-muted">Sample menu &amp; prices for demonstration.</p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {signatureDishes.map((dish) => (
            <li key={dish.id}>
              <DishCard dish={dish} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
