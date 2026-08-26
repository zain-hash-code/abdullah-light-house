// Section: FeaturedProducts (client filter)
"use client";

import Image from "next/image";
import { MessageCircle, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import type { FeaturedProductsSection, Product } from "@/types";
import { Card3DTilt } from "../3d/Card3DTilt";

function badgeClass(badge: string): string {
  switch (badge) {
    case "Bestseller":
      return "bg-amber-500/15 text-amber-800 border-amber-400/40";
    case "New Arrival":
      return "bg-primary-soft text-primary border-primary/40 shadow-sm";
    case "Hot Deal":
      return "bg-rose-500/15 text-rose-800 border-rose-400/40";
    case "Luxury":
      return "bg-purple-500/15 text-purple-800 border-purple-400/40";
    case "Gallery pick":
      return "bg-amber-100 text-amber-900 border-amber-300";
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
  const message = `${prefix} ${productName}. Could you share pricing, dimensions, and availability?`;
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
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category))];
    return [section.filterAllLabel, ...unique];
  }, [products, section.filterAllLabel]);

  const [active, setActive] = useState(section.filterAllLabel);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat =
        active === section.filterAllLabel || p.category === active;
      const matchesSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [products, active, section.filterAllLabel, searchQuery]);

  return (
    <div>
      {/* Category Pills and Live Search Bar */}
      <div className="mt-12 flex flex-col items-center gap-6">
        {/* Search Input */}
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chandeliers, pendants, sconces..."
            className="w-full rounded-full border border-line bg-surface/95 py-2.5 pl-11 pr-4 text-sm text-fg shadow-sm backdrop-blur-sm transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted hover:text-fg"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Scroll Filter */}
        <div
          className="-mx-1 flex w-full snap-x snap-mandatory flex-nowrap justify-start gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-2.5 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filter products by category"
        >
          {categories.map((cat) => {
            const selected = active === cat;
            const count =
              cat === section.filterAllLabel
                ? products.length
                : products.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                aria-pressed={selected}
                className={`flex shrink-0 snap-center items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ease-smooth focus-visible:outline-none touch-manipulation sm:text-sm ${
                  selected
                    ? "border-primary/40 bg-primary text-stone-950 shadow-glow ring-2 ring-primary/20"
                    : "border-line bg-surface/90 text-muted shadow-sm hover:border-primary/30 hover:text-fg"
                }`}
                onClick={() => setActive(cat)}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    selected ? "bg-stone-950/20 text-stone-950" : "bg-secondary text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Count Banner */}
      <div className="mt-8 flex items-center justify-between text-xs text-muted">
        <p>
          Showing <span className="font-semibold text-fg">{filtered.length}</span> pieces
          {searchQuery ? ` matching "${searchQuery}"` : ""}
        </p>
        <span className="flex items-center gap-1 text-primary">
          <Sparkles className="h-3 w-3" />
          Live Floor Collection
        </span>
      </div>

      {/* 3D Products Grid */}
      {filtered.length === 0 ? (
        <div className="mt-14 rounded-3xl border border-line bg-surface p-12 text-center shadow-sm">
          <p className="font-heading text-xl font-semibold text-fg">No products found</p>
          <p className="mt-2 text-sm text-muted">
            Try adjusting your search query or select another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setActive(section.filterAllLabel);
              setSearchQuery("");
            }}
            className="mt-6 inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-stone-950 shadow-glow"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <li key={product.id}>
              <Card3DTilt maxTilt={8} scale={1.02} className="h-full">
                <article className="glass-card flex h-full flex-col overflow-hidden transition duration-300 hover:border-primary/35 hover:shadow-card-hover">
                  {/* Product Image Frame */}
                  <div className="group relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-primary-soft via-secondary to-slate-200/70">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                  </div>

                  {/* Content Body */}
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-primary/20 bg-primary-soft px-3 py-0.5 text-xs font-semibold text-primary">
                        {product.category}
                      </span>
                      {product.badge ? (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${badgeClass(
                            product.badge,
                          )}`}
                        >
                          {product.badge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-heading text-xl font-bold tracking-tight text-fg transition hover:text-primary">
                      {product.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted line-clamp-3">
                      {product.description}
                    </p>

                    {/* WhatsApp Direct Enquiry Button */}
                    <div className="mt-auto pt-4 border-t border-line/60">
                      <a
                        href={buildEnquireUrl(
                          whatsappUrl,
                          section.enquireMessagePrefix,
                          product.name,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold text-stone-950 shadow-glow transition-all duration-300 ease-smooth hover:bg-primary-hover hover:shadow-card-hover active:scale-[0.98]"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                        <span>{section.enquireButtonLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Card3DTilt>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
