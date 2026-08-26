// Section: Features
"use client";

import { siteConfig } from "@/lib/metadata";
import { getFeatureIcon } from "@/lib/icons";
import { Card3DTilt } from "../3d/Card3DTilt";

export function Features() {
  const { featuresSection, features } = siteConfig;

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative scroll-mt-20 border-t border-line/80 bg-secondary/80 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <p className="chandelier-ornament mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden>✦</span>
            Showroom Excellence
            <span aria-hidden>✦</span>
          </p>
          <h2 id="features-heading" className="section-title">
            {featuresSection.heading}
          </h2>
          <div className="section-rule" aria-hidden />
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => {
            const Icon = getFeatureIcon(feature.icon);
            return (
              <li key={feature.title}>
                <Card3DTilt maxTilt={10} scale={1.03} className="h-full">
                  <article className="glass-card group flex h-full flex-col gap-4 p-7 transition-all duration-300 hover:border-primary/40">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex rounded-2xl border border-primary/20 bg-primary-soft p-3.5 text-primary shadow-inner transition duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-stone-950">
                        <Icon className="h-6 w-6" aria-hidden />
                      </div>
                      <span className="text-xs font-bold text-primary/40 group-hover:text-primary">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-fg group-hover:text-primary transition">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </article>
                </Card3DTilt>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
