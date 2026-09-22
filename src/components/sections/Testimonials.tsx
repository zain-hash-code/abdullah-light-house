// Section: Testimonials (Google Maps Verified Reviews)
"use client";

import { Star, CheckCircle, MessageSquareQuote } from "lucide-react";
import { siteConfig } from "@/lib/metadata";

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
  return `hsl(${h} 50% 32%)`;
}

export function Testimonials() {
  const { testimonialsSection, testimonials } = siteConfig;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-line/60 bg-surface/30 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <div className="section-eyebrow mb-3">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
            <span>Verified Google Reviews</span>
          </div>
          <h2 id="testimonials-heading" className="section-title">
            {testimonialsSection.heading}
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">{testimonialsSection.subheading}</p>
          <div className="section-rule" aria-hidden />
        </div>

        <ul className="mt-16 grid gap-7 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <article className="showroom-card relative flex h-full flex-col justify-between gap-5 p-6 sm:p-7 border-line transition-all duration-300 hover:border-primary/40 hover:shadow-showroom-hover">
                <div>
                  {/* Top Reviewer Header with Google Identifier */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold text-stone-100 shadow-inner ring-1 ring-white/10"
                        style={{ backgroundColor: hueFromName(t.name) }}
                      >
                        {initials(t.name)}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-fg leading-tight">{t.name}</p>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted">
                          {/* Google G icon indicator */}
                          <span className="font-bold text-emerald-400">Google</span>
                          <span>· Verified Local Shopper</span>
                        </div>
                      </div>
                    </div>
                    <MessageSquareQuote className="h-5 w-5 text-primary/40" />
                  </div>

                  {/* 5 Star Rating */}
                  <div
                    className="mt-4 flex items-center gap-1"
                    role="img"
                    aria-label={`${t.rating} out of 5 stars on Google`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={`${t.name}-star-${i}`}
                        className={`h-4 w-4 ${
                          i < t.rating
                            ? "fill-amber-400 text-amber-400 drop-shadow-sm"
                            : "text-stone-700"
                        }`}
                        aria-hidden
                      />
                    ))}
                    <span className="ml-2 font-mono text-xs font-bold text-amber-300">5.0</span>
                  </div>

                  {/* Review Text */}
                  <p className="mt-4 text-sm leading-relaxed text-fg/85 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>

                {/* Bottom Trust Badge */}
                <div className="border-t border-line/40 pt-3 text-[11px] font-semibold text-primary/90 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Bahawalpur Showroom Verified Visit</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
