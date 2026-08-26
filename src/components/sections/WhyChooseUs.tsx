// Section: WhyChooseUs
"use client";

import { siteConfig } from "@/lib/metadata";
import { getTrustIcon } from "@/lib/icons";
import { StatCounter } from "./StatCounter";
import { Card3DTilt } from "../3d/Card3DTilt";
import { Sparkles } from "lucide-react";

export function WhyChooseUs() {
  const { whyChooseUs } = siteConfig;

  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="relative scroll-mt-20 border-t border-line/80 bg-secondary/70 py-20 sm:scroll-mt-24 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <p className="chandelier-ornament mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="h-3 w-3" />
            Bahawalpur Trust & Heritage
            <Sparkles className="h-3 w-3" />
          </p>
          <h2 id="why-heading" className="section-title">
            {whyChooseUs.heading}
          </h2>
          <div className="section-rule" aria-hidden />
        </div>

        {/* 3D Animated Stat Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>

        {/* 3D Trust Cards */}
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {whyChooseUs.points.map((point) => {
            const Icon = getTrustIcon(point.icon);
            return (
              <li key={point.title}>
                <Card3DTilt maxTilt={8} scale={1.02} className="h-full">
                  <article className="glass-card flex h-full gap-5 p-7 transition hover:border-primary/40 hover:shadow-card-hover">
                    <div className="shrink-0 rounded-2xl border border-primary/20 bg-primary-soft p-4 text-primary shadow-inner">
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
                </Card3DTilt>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
