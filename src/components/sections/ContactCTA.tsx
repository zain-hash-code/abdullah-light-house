// Section: ContactCTA
"use client";

import { Clock, Mail, MapPin, Phone, MessageCircle, Navigation, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { Card3DTilt } from "../3d/Card3DTilt";

export function ContactCTA() {
  const { cta, contact } = siteConfig;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-line/80 py-20 sm:scroll-mt-24 sm:py-28"
    >
      {/* Dynamic Ambient Background Glow */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary-soft/90 via-page to-secondary"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(184,148,63,0.18),transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Visit Or Contact Our Gallery
        </div>

        <h2
          id="contact-heading"
          className="mt-4 font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl lg:text-5xl"
        >
          {cta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">{cta.subheading}</p>
        <div className="section-rule mx-auto mt-6" aria-hidden />

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <a
            href={cta.primaryBtn.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary min-w-[14rem]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{cta.primaryBtn.label}</span>
          </a>
          <a
            href={cta.secondaryBtn.href}
            className="btn-secondary min-w-[14rem]"
          >
            <Phone className="h-4 w-4" />
            <span>{cta.secondaryBtn.label}</span>
          </a>
        </div>

        {/* 3D Contact Cards Grid */}
        <div className="mt-16 grid gap-5 text-left sm:grid-cols-2">
          {/* Phone Card */}
          <Card3DTilt maxTilt={6} scale={1.02}>
            <div className="glass-card flex items-start gap-4 p-5">
              <div className="rounded-2xl border border-primary/20 bg-primary-soft p-3 text-primary shadow-inner">
                <Phone className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Phone Inquiry</p>
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  className="mt-1 inline-block font-heading text-lg font-bold text-fg transition hover:text-primary"
                >
                  {contact.phone}
                </a>
              </div>
            </div>
          </Card3DTilt>

          {/* Email Card */}
          <Card3DTilt maxTilt={6} scale={1.02}>
            <div className="glass-card flex items-start gap-4 p-5">
              <div className="rounded-2xl border border-primary/20 bg-primary-soft p-3 text-primary shadow-inner">
                <Mail className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Email Inquiry</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 inline-block break-all font-semibold text-fg transition hover:text-primary text-sm sm:text-base"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </Card3DTilt>

          {/* Address Card */}
          <Card3DTilt maxTilt={6} scale={1.02} className="sm:col-span-2">
            <div className="glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl border border-primary/20 bg-primary-soft p-3 text-primary shadow-inner">
                  <MapPin className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Showroom Address</p>
                  <p className="mt-1 font-semibold leading-relaxed text-fg">
                    {contact.address}
                  </p>
                </div>
              </div>
              {contact.mapUrl && (
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-xs font-semibold text-primary shadow-sm transition hover:bg-primary hover:text-stone-950 self-start sm:self-center shrink-0"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                </a>
              )}
            </div>
          </Card3DTilt>

          {/* Hours Card */}
          <Card3DTilt maxTilt={6} scale={1.02} className="sm:col-span-2">
            <div className="glass-card flex items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl border border-primary/20 bg-primary-soft p-3 text-primary shadow-inner">
                  <Clock className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Showroom Timings</p>
                  <p className="mt-0.5 font-bold text-fg">{contact.hours}</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Open Everyday
              </span>
            </div>
          </Card3DTilt>
        </div>

        {/* Embedded Google Map */}
        {contact.mapEmbedSrc ? (
          <div className="mt-12 w-full text-left">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card aspect-[16/9] max-h-[380px] w-full">
              <iframe
                title="Abdullah Light House Location Map"
                src={contact.mapEmbedSrc}
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
