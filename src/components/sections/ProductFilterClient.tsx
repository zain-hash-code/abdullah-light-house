// Section: FeaturedProducts (client filter)
"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import type { FeaturedProductsSection, Product } from "@/types";

function badgeClass(badge: string): string {
  switch (badge) {
    case "Bestseller":
      return "bg-amber-50 text-amber-900 border-amber-200/90";
    case "New Arrival":
      return "bg-primary-soft text-fg border-primary/30";
    case "Hot Deal":
      return "bg-red-50 text-red-900 border-red-200/90";
    case "Luxury":
      return "bg-purple-50 text-purple-900 border-purple-200/90";
    case "Gallery pick":
      return "bg-primary-soft text-primary border-primary/35";
    default:
      return "bg-secondary text-fg border-line";
  }
}

function buildEnquireUrl(
  whatsappUrl: string,
  prefix: string,
  productName: string,
): string {
  const base = whatsappUrl.split("?")[0];
  const message = `${prefix} ${productName}`;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function ProductFilterClient({
  products,
  section,
  whatsappUrl,
}: {
  products: Product[];
  section: FeaturedProductsSection;
  whatsappUrl: string;
}) {
  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category))];
    return [section.filterAllLabel, ...unique];
  }, [products, section.filterAllLabel]);

  const [active, setActive] = useState(section.filterAllLabel);

  const filtered =
    active === section.filterAllLabel
      ? products
      : products.filter((p) => p.category === active);

  return (
    <div>
      <div
        className="mt-12 -mx-1 flex snap-x snap-mandatory flex-nowrap justify-start gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-2.5 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Filter products by category"
      >
        {categories.map((cat) => {
          const selected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={selected}
              className={`shrink-0 snap-center rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ease-smooth focus-visible:outline-none touch-manipulation ${
                selected
                  ? "border-primary/30 bg-primary-soft text-primary shadow-card ring-2 ring-primary/15"
                  : "border-line bg-surface text-muted shadow-sm hover:border-primary/25 hover:text-fg"
              }`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <li key={product.id}>
            <article className="glass-card flex h-full flex-col overflow-hidden transition duration-300 hover:border-primary/25 hover:shadow-card-hover">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-primary-soft via-secondary to-slate-200/70">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover mix-blend-normal"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-line bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted">
                    {product.category}
                  </span>
                  {product.badge ? (
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass(product.badge)}`}
                    >
                      {product.badge}
                    </span>
                  ) : null}
                </div>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-fg">
                  {product.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {product.description}
                </p>
                <a
                  href={buildEnquireUrl(
                    whatsappUrl,
                    section.enquireMessagePrefix,
                    product.name,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary/80 bg-primary px-4 py-3 text-sm font-semibold text-stone-950 shadow-glow transition-all duration-300 ease-smooth hover:bg-primary-hover hover:shadow-card-hover"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  {section.enquireButtonLabel}
                </a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
