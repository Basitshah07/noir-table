"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/layout/SectionHeading";
import { formatPkr, menuCategories, menuItems } from "@/data/menu";

export default function Menu() {
  const [activeCategoryId, setActiveCategoryId] = useState(menuCategories[0].id);
  const activeCategory =
    menuCategories.find((category) => category.id === activeCategoryId) ??
    menuCategories[0];
  const items = menuItems.filter((item) => item.categoryId === activeCategory.id);

  return (
    <section id="menu" className="bg-noir py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Complete Menu"
            title="Explore the Menu"
            description="Seven categories, cooked fresh to order. Prices are sample demonstration prices in PKR."
          />
          <p className="text-sm text-muted">Sample menu &amp; prices for demonstration.</p>
        </div>

        <div
          role="group"
          aria-label="Menu categories"
          className="mt-12 flex flex-wrap gap-3"
        >
          {menuCategories.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategoryId(category.id)}
                className={`inline-flex min-h-11 items-center rounded-full border px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                  isActive
                    ? "border-gold bg-gold text-noir"
                    : "border-line bg-transparent text-white hover:border-gold hover:text-gold"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          key={activeCategory.id}
          className="menu-fade mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14"
        >
          <div className="relative min-h-64 overflow-hidden rounded-2xl border border-line lg:min-h-full">
            <Image
              src={activeCategory.image}
              alt={activeCategory.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-noir/85 px-6 py-5">
              <h3 className="font-display text-2xl font-semibold text-white">
                {activeCategory.label}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {activeCategory.blurb}
              </p>
            </div>
          </div>

          {items.length > 0 ? (
            <ul className="flex flex-col divide-y divide-line" aria-live="polite">
              {items.map((item) => (
                <li key={item.id} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-4">
                    <h4 className="font-display text-xl font-semibold text-white">
                      {item.name}
                    </h4>
                    <span
                      aria-hidden="true"
                      className="min-w-6 flex-1 border-b border-dotted border-line"
                    />
                    <p className="shrink-0 font-display text-lg font-semibold whitespace-nowrap text-gold">
                      {formatPkr(item.pricePkr)}
                    </p>
                  </div>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex items-center justify-center rounded-2xl border border-dashed border-line px-6 py-16 text-center">
              <p className="text-muted">
                No items in this category yet — please check back soon, or call us
                and ask what the kitchen is serving today.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
