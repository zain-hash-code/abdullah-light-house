// Section: Hero
"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/metadata";
import { Chandelier3DCanvas } from "../3d/Chandelier3DCanvas";
import { ShieldCheck, Award, ArrowRight, MapPin, CheckCircle2 } from "lucide-react";

export function Hero() {
  const { site, hero } = siteConfig;
  const words = hero.headline.split(" ");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[92vh] flex-col justify-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Ceiling Refraction Architectural Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_30%,transparent_100%)]"
        aria-hidden
      />

      {/* Warm Ambient Ceiling Glow radiating down */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[550px] w-[900px] rounded-full bg-[radial-gradient(ellipse_at_center,var(--glow-ambient,rgba(212,175,55,0.22)),transparent_65%)] blur-3xl opacity-75"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Headline & Hero Content */}
        <div className="text-center lg:col-span-7 lg:text-left">
          {/* Authentic Local Showroom Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface/90 px-4 py-1.5 shadow-spec backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-fg/90">
              Chiragh Alam Market, Bahawalpur
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
          </div>

          {/* Luxury Editorial Headline */}
          <h1
            id="hero-heading"
            className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-fg sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl"
          >
            {words.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className={`hero-word mr-[0.25em] ${
                  i % 3 === 1 ? "shimmer-text" : ""
                }`}
                style={{ animationDelay: `${0.12 + i * 0.06}s` }}
              >
                {word}
              </span>
            ))}
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0 lg:max-w-xl">
            {hero.subheadline}
          </p>

          {/* Heritage Tagline */}
          <div className="mt-4 flex items-center justify-center gap-3 text-xs font-medium text-primary/80 lg:justify-start">
            <span className="h-px w-6 bg-primary/40" />
            <span className="tracking-wider uppercase">{site.tagline}</span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-4 lg:justify-start">
            <Link href={hero.ctaPrimary.href} className="btn-primary min-w-[13.5rem]">
              <span>{hero.ctaPrimary.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={hero.ctaSecondary.href} className="btn-secondary min-w-[13.5rem]">
              <span>{hero.ctaSecondary.label}</span>
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-line/50 pt-6 text-xs text-muted sm:gap-8 lg:justify-start">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="font-semibold text-fg/90">100% Wiring Safety Checked</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span className="font-semibold text-fg/90">500+ Homes Illuminated</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span className="font-semibold text-fg/90">In-Store Live Scale Inspection</span>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Interactive WebGL Chandelier Canvas */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="relative w-full">
            {/* Glowing background halo */}
            <div
              className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/15 via-brass/10 to-transparent blur-3xl"
              aria-hidden
            />
            <Chandelier3DCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
