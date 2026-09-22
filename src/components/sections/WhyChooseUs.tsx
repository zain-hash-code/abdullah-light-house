// Section: WhyChooseUs (Trust & Showroom Authority)
"use client";

import { siteConfig } from "@/lib/metadata";
import { getTrustIcon } from "@/lib/icons";
import { StatCounter } from "./StatCounter";
import { ShieldCheck } from "lucide-react";

export function WhyChooseUs() {
  const { whyChooseUs } = siteConfig;

  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="relative scroll-mt-20 border-t border-line/60 bg-surface/50 py-20 sm:scroll-mt-24 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <div className="section-eyebrow mb-3">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
            <span>Showroom Integrity & Proof</span>
          </div>
          <h2 id="why-heading" className="section-title">
            {whyChooseUs.heading}
          </h2>
          <div className="section-rule" aria-hidden />
        </div>

        {/* Showroom Engraved Specification Plaques */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Showroom Quality Commitments */}
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {whyChooseUs.points.map((point) => {
            const Icon = getTrustIcon(point.icon);
            return (
              <li key={point.title}>
                <article className="showroom-card flex h-full gap-5 p-6 sm:p-7 transition-all duration-300 hover:border-primary/40 hover:shadow-showroom-hover">
                  <div className="shrink-0 rounded-xl border border-primary/25 bg-primary/10 p-3.5 text-primary shadow-inner">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-fg">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {point.description}
                    </p>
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
