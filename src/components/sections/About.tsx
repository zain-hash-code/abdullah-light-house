// Section: About
"use client";

import { Phone, UserRound, Sparkles, MapPin, CheckCircle } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/metadata";
import { Card3DTilt } from "../3d/Card3DTilt";

/** Pakistani mobile shown as 03xx… → tel:+923xx… */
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
      className="relative scroll-mt-20 border-t border-line/80 py-20 sm:scroll-mt-24 sm:py-28 overflow-hidden"
    >
      {/* Background ambient lighting halo */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(201,168,76,0.08),transparent_65%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro max-w-3xl">
          <p className="chandelier-ornament mb-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium tracking-[0.25em]">
            <span aria-hidden>✦</span>
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary/40" />
            <span className="font-sans uppercase text-muted text-xs font-semibold">{about.kicker}</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary/40" />
            <span aria-hidden>✦</span>
          </p>
          <h2 id="about-heading" className="section-title">
            {about.heading}
          </h2>
          <p className="mt-4 text-lg text-muted">{about.subheading}</p>
          <div className="section-rule" aria-hidden />
        </div>

        {/* Narrative Panel */}
        <div className="mx-auto mt-14 max-w-4xl glass-card p-8 sm:p-10 border-primary/20 bg-surface/90 shadow-card backdrop-blur-md">
          <div className="space-y-5 text-base leading-relaxed text-fg/90 sm:text-lg">
            {about.story.map((paragraph, i) => (
              <p key={i} className="first-letter:text-3xl first-letter:font-heading first-letter:font-bold first-letter:text-primary">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-6 text-xs text-muted">
            <div className="flex items-center gap-2 font-medium text-fg">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Chiragh Alam Market, near Eid Gah Chowk, Bahawalpur</span>
            </div>
            <div className="flex items-center gap-2 font-medium text-primary">
              <CheckCircle className="h-4 w-4" />
              <span>Verified Local Business</span>
            </div>
          </div>
        </div>

        {/* Founders / Curators Section */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface/90 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm">
            <Sparkles className="h-3 w-3" />
            Leadership & Advisory
          </div>
          <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-fg sm:text-3xl lg:text-4xl">
            {about.ownersTitle}
          </h3>
          <div className="section-rule-muted mx-auto mt-4" aria-hidden />
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {about.owners.map((owner) => (
            <li key={owner.name}>
              <Card3DTilt maxTilt={6} scale={1.02} className="h-full">
                <article className="glass-card flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-primary/35 hover:shadow-card-hover">
                  <div className="flex flex-col sm:flex-row h-full">
                    {/* Portrait Avatar / Photo */}
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-gradient-to-br from-primary-soft via-secondary to-stone-200/80 sm:aspect-auto sm:h-auto sm:w-48 md:w-56">
                      {owner.image?.trim() ? (
                        <Image
                          src={owner.image}
                          alt={owner.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 224px"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="flex h-full min-h-[14rem] flex-col items-center justify-center gap-3 p-6 sm:min-h-[16rem]"
                          role="img"
                          aria-label={`Portrait for ${owner.name}`}
                        >
                          <div className="rounded-full border-2 border-primary/30 bg-surface/95 p-7 text-primary shadow-glow transition-transform duration-300 hover:scale-105">
                            <UserRound className="h-14 w-14 sm:h-16 sm:w-16" strokeWidth={1.2} aria-hidden />
                          </div>
                          <span className="rounded-full bg-primary/10 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                            In-Store Expert
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Owner Details */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="font-heading text-2xl font-bold tracking-tight text-fg">
                          {owner.name}
                        </p>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">
                          {owner.role}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-muted">
                          {owner.bio}
                        </p>
                      </div>

                      {owner.phone?.trim() ? (
                        <div className="mt-6 border-t border-line/70 pt-4">
                          <a
                            href={pkPhoneHref(owner.phone)}
                            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface px-4 py-2 text-xs font-semibold text-fg transition-all duration-200 hover:border-primary hover:bg-primary hover:text-stone-950"
                          >
                            <Phone className="h-3.5 w-3.5 text-primary group-hover:text-stone-950" aria-hidden />
                            Direct Contact: {owner.phone.trim()}
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Card3DTilt>
            </li>
          ))}
        </ul>

        {/* Showroom Visit Note Card */}
        <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-primary/25 bg-gradient-to-r from-primary-soft via-surface to-primary-soft p-6 text-center shadow-card">
          <p className="font-medium text-fg">
            <span className="text-primary font-bold">✦ </span>
            {about.showroomNote}
          </p>
        </div>
      </div>
    </section>
  );
}
