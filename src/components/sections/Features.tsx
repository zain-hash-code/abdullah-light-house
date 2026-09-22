// Section: Features (Showroom Standards & Guarantees)
"use client";

import { siteConfig } from "@/lib/metadata";
import { getFeatureIcon } from "@/lib/icons";
import { ShieldCheck } from "lucide-react";

const FEATURE_TAGS: Record<string, string> = {
  "Luxury Designs": "Curated Finishes",
  "Quality Guaranteed": "Wiring & Load Tested",
  "Affordable Prices": "Bazaar Direct Pricing",
  "Easy Returns": "Hassle-Free Exchange",
};

export function Features() {
  const { featuresSection, features } = siteConfig;

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative scroll-mt-20 border-t border-line/60 bg-surface/40 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <div className="section-eyebrow mb-3">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
            <span>Showroom Standards</span>
          </div>
          <h2 id="features-heading" className="section-title">
            {featuresSection.heading}
          </h2>
          <div className="section-rule" aria-hidden />
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = getFeatureIcon(feature.icon);
            const tag = FEATURE_TAGS[feature.title] || "Showroom Standard";

            return (
              <li key={feature.title}>
                <article className="spec-plate group flex h-full flex-col justify-between p-6 sm:p-7 transition-all duration-300 hover:border-primary/40 hover:bg-surface/95 hover:shadow-showroom-hover">
                  <div>
                    {/* Top Header: Icon & Standard Spec Tag */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary shadow-inner transition-colors duration-300 group-hover:bg-primary group-hover:text-stone-950">
                        <Icon className="h-5 w-5" aria-hidden />
                      </div>
                      <span className="rounded-md border border-line bg-stone-900/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary/90">
                        {tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-fg transition-colors group-hover:text-primary">
                      {feature.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom Verification Accent Line */}
                  <div className="mt-6 flex items-center gap-2 border-t border-line/40 pt-4 text-[11px] font-medium text-muted/80">
                    <span className="h-1 w-1 rounded-full bg-primary/60" />
                    <span>Verified Showroom Guarantee</span>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
