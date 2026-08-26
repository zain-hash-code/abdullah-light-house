// Section: Hero
"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/metadata";
import { Chandelier3DCanvas } from "../3d/Chandelier3DCanvas";
import { Sparkles, ShieldCheck, Award, ArrowRight } from "lucide-react";

export function Hero() {
  const { site, hero } = siteConfig;
  const words = hero.headline.split(" ");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[92vh] flex-col justify-center overflow-hidden hero-glow px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Background Architectural Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(184,148,63,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(184,148,63,0.05)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]"
        aria-hidden
      />

      {/* Floating Ambient Sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="particle left-[10%] top-[18%] h-2 w-2" style={{ animationDelay: "0s" }} />
        <span className="particle right-[14%] top-[24%] h-3 w-3" style={{ animationDelay: "0.8s" }} />
        <span className="particle left-[18%] bottom-[22%] h-2.5 w-2.5" style={{ animationDelay: "1.6s" }} />
        <span className="particle right-[22%] bottom-[18%] h-2 w-2" style={{ animationDelay: "2.4s" }} />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Headline & Hero Content */}
        <div className="text-center lg:col-span-7 lg:text-left">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface/95 px-4 py-1.5 shadow-card backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm">
              {hero.badge}
            </span>
          </div>

          {/* 3D Animated Headline */}
          <h1
            id="hero-heading"
            className="font-heading text-4xl font-semibold leading-[1.12] tracking-tight text-fg sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl"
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

          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-primary/80">
            ✦ {site.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-4 lg:justify-start">
            <Link href={hero.ctaPrimary.href} className="btn-primary min-w-[13rem]">
              <span>{hero.ctaPrimary.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={hero.ctaSecondary.href} className="btn-secondary min-w-[13rem]">
              <span>{hero.ctaSecondary.label}</span>
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-line/80 pt-6 text-xs text-muted sm:gap-8 lg:justify-start">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="font-semibold text-fg">100% Wiring Safety Checked</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span className="font-semibold text-fg">500+ Homes Illuminated</span>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Interactive WebGL Chandelier Canvas */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="relative w-full">
            {/* Glowing background halo */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-primary/20 via-brass/15 to-transparent blur-3xl"
              aria-hidden
            />
            <Chandelier3DCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
