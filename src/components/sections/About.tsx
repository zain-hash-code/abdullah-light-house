// Section: About (Heritage & Curators)
"use client";

import { Phone, MapPin, CheckCircle, Clock, Building2 } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/metadata";
import placeholders from "@/data/placeholders.json";

function pkPhoneHref(display: string): string {
  const digits = display.replace(/\D/g, "");
  if (!digits) return "#";
  const national = digits.startsWith("0") ? digits.slice(1) : digits;
  return `tel:+92${national}`;
}

export function About() {
  const { about } = siteConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-line/60 py-20 sm:scroll-mt-24 sm:py-28 overflow-hidden"
    >
      {/* Ambient background light spread */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(212,175,55,0.08),transparent_65%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro max-w-3xl">
          <div className="section-eyebrow mb-3">
            <Building2 className="h-3.5 w-3.5 text-primary" aria-hidden />
            <span>Family Heritage & Craft</span>
          </div>
          <h2 id="about-heading" className="section-title">
            {about.heading}
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">{about.subheading}</p>
          <div className="section-rule" aria-hidden />
        </div>

        {/* Narrative Panel Styled as Heritage Atelier Plaque */}
        <div className="mx-auto mt-14 max-w-4xl showroom-card p-7 sm:p-10 border-primary/20 bg-surface/90 shadow-showroom backdrop-blur-md">
          <div className="space-y-5 text-base leading-relaxed text-fg/90 sm:text-lg">
            {about.story.map((paragraph, i) => (
              <p
                key={i}
                className="first-letter:text-3xl first-letter:font-heading first-letter:font-bold first-letter:text-primary first-letter:mr-1"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line/50 pt-6 text-xs text-muted">
            <div className="flex items-center gap-2 font-medium text-fg/90">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span>Chiragh Alam Market, near Eid Gah Chowk, Bahawalpur</span>
            </div>
            <div className="flex items-center gap-2 font-medium text-primary">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>Verified Physical Showroom</span>
            </div>
          </div>
        </div>

        {/* Founders / Curators Section */}
        <div className="mt-24 text-center">
          <div className="section-eyebrow mb-3">
            <span>In-Store Leadership & Guidance</span>
          </div>
          <h3 className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl lg:text-4xl">
            {about.ownersTitle}
          </h3>
          <div className="section-rule-muted mx-auto mt-4" aria-hidden />
        </div>

        {/* Curator Profile Cards */}
        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {about.owners.map((owner) => {
            const blurUrl =
              owner.image && (placeholders as Record<string, string>)[owner.image]
                ? (placeholders as Record<string, string>)[owner.image]
                : undefined;

            return (
              <li key={owner.name}>
                <article className="showroom-card flex h-full flex-col overflow-hidden border-line hover:border-primary/40 hover:shadow-showroom-hover transition-all duration-300">
                  <div className="flex flex-col sm:flex-row h-full">
                    {/* Portrait Photo */}
                    <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-stone-900 sm:aspect-auto sm:h-auto sm:w-48 md:w-56">
                      {owner.image?.trim() ? (
                        <Image
                          src={owner.image}
                          alt={`Portrait of ${owner.name}, ${owner.role}`}
                          fill
                          className="object-cover object-top transition-transform duration-500 hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 224px"
                          placeholder={blurUrl ? "blur" : "empty"}
                          blurDataURL={blurUrl}
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full min-h-[14rem] items-center justify-center p-6 text-primary">
                          <Building2 className="h-16 w-16 opacity-40" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent sm:bg-gradient-to-r" />
                    </div>

                    {/* Owner Details */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                            In-Store Specialist
                          </span>
                        </div>
                        <h4 className="mt-2 font-heading text-2xl font-bold tracking-tight text-fg">
                          {owner.name}
                        </h4>
                        <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-primary/90">
                          {owner.role}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {owner.bio}
                        </p>
                      </div>

                      {owner.phone?.trim() ? (
                        <div className="mt-6 border-t border-line/40 pt-4">
                          <a
                            href={pkPhoneHref(owner.phone)}
                            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/90 px-4 py-2 text-xs font-bold text-fg transition-all duration-300 hover:border-primary hover:bg-primary hover:text-stone-950 shadow-sm"
                          >
                            <Phone className="h-3.5 w-3.5 text-primary" aria-hidden />
                            <span>Direct Call: {owner.phone.trim()}</span>
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {/* Showroom Visit Invitation Plaque */}
        <div className="mx-auto mt-16 max-w-2xl spec-plate p-6 text-center shadow-showroom">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Clock className="h-5 w-5 text-primary shrink-0" aria-hidden />
            <p className="text-sm font-medium text-fg/95">
              {about.showroomNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
