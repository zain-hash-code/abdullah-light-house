// Section: Testimonials
"use client";

import { Star, CheckCircle, Quote } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { Card3DTilt } from "../3d/Card3DTilt";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] ?? "";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

function hueFromName(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) {
    h = (h + name.charCodeAt(i) * (i + 1)) % 360;
  }
  return `hsl(${h} 48% 44%)`;
}

export function Testimonials() {
  const { testimonialsSection, testimonials } = siteConfig;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-line/80 bg-surface py-20 sm:scroll-mt-24 sm:py-28"
    >
      {/* Decorative ambient quote glyph */}
      <span
        className="pointer-events-none absolute -left-4 top-8 font-heading text-[12rem] font-semibold leading-none text-primary/[0.05] sm:text-[18rem]"
        aria-hidden
      >
        “
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <p className="chandelier-ornament mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden>✦</span>
            Verified Customer Reviews
            <span aria-hidden>✦</span>
          </p>
          <h2 id="testimonials-heading" className="section-title">
            {testimonialsSection.heading}
          </h2>
          <p className="mt-4 text-muted">{testimonialsSection.subheading}</p>
          <div className="section-rule-muted" aria-hidden />
        </div>

        <ul className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <Card3DTilt maxTilt={8} scale={1.02} className="h-full">
                <article className="glass-card relative flex h-full flex-col justify-between gap-5 p-7 transition hover:border-primary/35 hover:shadow-card-hover">
                  <div>
                    {/* Top Reviewer Info & Google Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white shadow-md ring-2 ring-surface"
                          style={{ backgroundColor: hueFromName(t.name) }}
                        >
                          {initials(t.name)}
                        </div>
                        <div>
                          <p className="font-bold text-fg">{t.name}</p>
                          <div className="flex items-center gap-1 text-[11px] text-muted">
                            <CheckCircle className="h-3 w-3 text-emerald-600" />
                            <span>{t.location}</span>
                          </div>
                        </div>
                      </div>
                      <Quote className="h-6 w-6 text-primary/30" />
                    </div>

                    {/* Star Rating */}
                    <div
                      className="mt-4 flex items-center gap-1"
                      role="img"
                      aria-label={`${t.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={`${t.name}-star-${i}`}
                          className={`h-4 w-4 ${
                            i < t.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-line"
                          }`}
                          aria-hidden
                        />
                      ))}
                      <span className="sr-only">{t.rating} out of 5 stars</span>
                    </div>

                    {/* Review Text */}
                    <p className="mt-4 text-sm leading-relaxed text-fg/80">
                      “{t.text}”
                    </p>
                  </div>

                  <div className="border-t border-line/60 pt-3 text-[11px] font-semibold text-primary">
                    ★ Verified Showroom Shopper
                  </div>
                </article>
              </Card3DTilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
