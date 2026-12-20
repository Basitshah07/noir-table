import Image from "next/image";
import { formatPkr, type Dish } from "@/data/menu";

export default function DishCard({ dish }: { dish: Dish }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-noir transition-all duration-300 hover:-translate-y-1 hover:border-gold/60">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={dish.image}
          alt={dish.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-noir/85 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
          {dish.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl leading-snug font-semibold text-white">
            {dish.name}
          </h3>
          <p className="shrink-0 font-display text-lg font-semibold whitespace-nowrap text-gold">
            {formatPkr(dish.pricePkr)}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-muted">{dish.description}</p>
      </div>
    </article>
  );
}
