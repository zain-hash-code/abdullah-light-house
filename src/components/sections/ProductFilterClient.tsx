// Section: FeaturedProducts (client filter & showroom cards)
"use client";

import Image from "next/image";
import { MessageCircle, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import type { FeaturedProductsSection, Product } from "@/types";
import placeholders from "@/data/placeholders.json";

function badgeClass(badge: string): string {
  switch (badge) {
    case "Bestseller":
      return "bg-amber-500/20 text-amber-300 border-amber-400/40";
    case "New Arrival":
      return "bg-primary/20 text-primary border-primary/40";
    case "Hot Deal":
      return "bg-rose-500/20 text-rose-300 border-rose-400/40";
    case "Luxury":
      return "bg-purple-500/20 text-purple-300 border-purple-400/40";
    case "Gallery pick":
      return "bg-amber-400/15 text-amber-200 border-amber-300/40";
    default:
      return "bg-stone-800/80 text-fg border-line";
  }
}

function buildEnquireUrl(
  whatsappUrl: string,
  prefix: string,
  productName: string,
): string {
  const base = whatsappUrl.split("?")[0];
  const message = `Assalam-o-Alaikum, I am inquiring about ${productName} from your Bahawalpur showroom floor. Could you share pricing, dimensions, and availability?`;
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
      {/* Category Pills & Live Search Bar */}
      <div className="mt-12 flex flex-col items-center gap-6">
        {/* Search Input */}
        <div className="relative w-full max-w-md">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
            aria-hidden
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chandeliers, pendants, sconces..."
            className="w-full rounded-full border border-line bg-surface/90 py-2.5 pl-11 pr-14 text-sm text-fg placeholder:text-muted/70 shadow-spec backdrop-blur-md transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded px-1 text-xs font-semibold text-muted hover:text-fg"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Filter Pills with Item Counts */}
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
                className={`flex shrink-0 snap-center items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 touch-manipulation sm:text-sm ${
                  selected
                    ? "border-primary/50 bg-primary text-stone-950 shadow-glow font-bold scale-[1.02]"
                    : "border-line bg-surface/80 text-muted hover:border-primary/40 hover:text-fg hover:bg-surface"
                }`}
                onClick={() => setActive(cat)}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] font-bold ${
                    selected
                      ? "bg-stone-950/20 text-stone-950"
                      : "bg-white/5 text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Count Status Bar */}
      <div className="mt-8 flex items-center justify-between text-xs text-muted">
        <p>
          Showing <span className="font-bold text-fg">{filtered.length}</span> pieces
          {searchQuery ? ` matching "${searchQuery}"` : ""}
        </p>
        <span className="flex items-center gap-1.5 font-medium text-primary">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Live Bahawalpur Showroom Floor</span>
        </span>
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="mt-14 rounded-2xl border border-line bg-surface/80 p-12 text-center shadow-spec">
          <p className="font-heading text-xl font-bold text-fg">No fixtures found</p>
          <p className="mt-2 text-sm text-muted">
            Try adjusting your search query or select another category above.
          </p>
          <button
            type="button"
            onClick={() => {
              setActive(section.filterAllLabel);
              setSearchQuery("");
            }}
            className="btn-primary mt-6 text-xs"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const blurUrl = (placeholders as Record<string, string>)[product.image];

            return (
              <li key={product.id}>
                <article className="showroom-card flex h-full flex-col overflow-hidden border-line transition-all duration-300 hover:border-primary/40 hover:shadow-showroom-hover">
                  {/* Fixture Image Container */}
                  <div className="group relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
                    <Image
                      src={product.image}
                      alt={`${product.name} - ${product.category} at Abdullah Light House, Bahawalpur`}
                      fill
                      className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      placeholder={blurUrl ? "blur" : "empty"}
                      blurDataURL={blurUrl}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>

                  {/* Body Content */}
                  <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                        {product.category}
                      </span>
                      {product.badge ? (
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeClass(
                            product.badge,
                          )}`}
                        >
                          {product.badge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-heading text-xl font-bold tracking-tight text-fg transition-colors hover:text-primary">
                      {product.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted line-clamp-3">
                      {product.description}
                    </p>

                    {/* WhatsApp Direct Enquiry Button */}
                    <div className="mt-auto pt-4 border-t border-line/40">
                      <a
                        href={buildEnquireUrl(
                          whatsappUrl,
                          section.enquireMessagePrefix,
                          product.name,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold text-white shadow-md transition-all duration-300 hover:bg-emerald-500 hover:shadow-glow active:scale-[0.98]"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
