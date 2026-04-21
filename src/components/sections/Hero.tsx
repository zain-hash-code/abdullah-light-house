// Section: Hero
import Link from "next/link";
import { siteConfig } from "@/lib/metadata";

export function Hero() {
  const { site, hero } = siteConfig;
  const words = hero.headline.split(" ");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden hero-glow px-4 pb-24 pt-28 sm:px-6 lg:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(120,113,108,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,113,108,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_20%,transparent_100%)]"
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="particle left-[8%] top-[20%] h-2 w-2" style={{ animationDelay: "0s" }} />
        <span className="particle right-[12%] top-[30%] h-3 w-3" style={{ animationDelay: "0.5s" }} />
        <span className="particle left-[20%] bottom-[25%] h-2 w-2" style={{ animationDelay: "1s" }} />
        <span className="particle right-[25%] bottom-[20%] h-2 w-2" style={{ animationDelay: "1.5s" }} />
        <span className="particle left-1/2 top-[15%] h-2 w-2 -translate-x-1/2" style={{ animationDelay: "0.3s" }} />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="mb-7 inline-flex items-center rounded-full border border-primary/15 bg-surface/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary shadow-card backdrop-blur-sm ring-1 ring-primary/5 sm:text-sm">
          {hero.badge}
        </p>

        <h1
          id="hero-heading"
          className="break-words font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl md:text-6xl md:leading-[1.06] lg:text-7xl"
        >
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="hero-word mr-[0.25em]"
              style={{ animationDelay: `${0.15 + i * 0.07}s` }}
            >
              {word}
            </span>
          ))}
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {hero.subheadline}
        </p>

        <p className="mt-5 text-sm font-medium text-muted">{site.tagline}</p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <Link href={hero.ctaPrimary.href} className="btn-primary min-w-[12rem]">
            {hero.ctaPrimary.label}
          </Link>
          <Link href={hero.ctaSecondary.href} className="btn-secondary min-w-[12rem]">
            {hero.ctaSecondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
