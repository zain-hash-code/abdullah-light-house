// Section: ContactCTA (Showroom Directions & Direct Inquiries)
"use client";

import { Clock, Mail, MapPin, Phone, MessageCircle, Navigation, Building } from "lucide-react";
import { siteConfig } from "@/lib/metadata";

export function ContactCTA() {
  const { cta, contact } = siteConfig;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-line/60 py-20 sm:scroll-mt-24 sm:py-28"
    >
      {/* Showroom Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(212,175,55,0.12),transparent_60%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="section-eyebrow mb-3">
          <Building className="h-3.5 w-3.5 text-primary" aria-hidden />
          <span>Showroom Directions & Inquiries</span>
        </div>

        <h2
          id="contact-heading"
          className="mt-3 font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl lg:text-5xl"
        >
          {cta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">
          {cta.subheading}
        </p>
        <div className="section-rule mx-auto mt-6" aria-hidden />

        {/* Primary Contact Action Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <a
            href={cta.primaryBtn.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary min-w-[14.5rem]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{cta.primaryBtn.label}</span>
          </a>
          <a
            href={cta.secondaryBtn.href}
            className="btn-secondary min-w-[14.5rem]"
          >
            <Phone className="h-4 w-4" />
            <span>{cta.secondaryBtn.label}</span>
          </a>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-14 grid gap-5 text-left sm:grid-cols-2">
          {/* Phone Card */}
          <div className="showroom-card flex items-start gap-4 p-5 sm:p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-showroom-hover">
            <div className="rounded-xl border border-primary/25 bg-primary/10 p-3 text-primary shadow-inner shrink-0">
              <Phone className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted">
                Direct Showroom Line
              </p>
              <a
                href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                className="mt-1 inline-block font-heading text-xl font-bold text-fg transition-colors hover:text-primary"
              >
                {contact.phone}
              </a>
              <p className="mt-1 text-xs text-muted">WhatsApp & Call available</p>
            </div>
          </div>

          {/* Email Card */}
          <div className="showroom-card flex items-start gap-4 p-5 sm:p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-showroom-hover">
            <div className="rounded-xl border border-primary/25 bg-primary/10 p-3 text-primary shadow-inner shrink-0">
              <Mail className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted">
                Email Inquiry
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 inline-block break-all font-semibold text-fg transition-colors hover:text-primary text-sm sm:text-base"
              >
                {contact.email}
              </a>
              <p className="mt-1 text-xs text-muted">Custom orders & quotes</p>
            </div>
          </div>

          {/* Address Card */}
          <div className="showroom-card sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-showroom-hover">
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-primary/25 bg-primary/10 p-3 text-primary shadow-inner shrink-0">
                <MapPin className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted">
                  Physical Showroom Address
                </p>
                <p className="mt-1 font-semibold leading-relaxed text-fg text-sm sm:text-base">
                  {contact.address}
                </p>
                <p className="mt-1 text-xs text-primary/80">
                  Landmark: Near Shikarpuri Gate & Eid Gah Chowk
                </p>
              </div>
            </div>
            {contact.mapUrl && (
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-5 py-2.5 text-xs font-bold text-primary shadow-sm transition-all duration-200 hover:bg-primary hover:text-stone-950 shrink-0 self-start sm:self-center"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Directions</span>
              </a>
            )}
          </div>

          {/* Timings Card */}
          <div className="showroom-card sm:col-span-2 flex items-center justify-between gap-4 p-5 sm:p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-showroom-hover">
            <div className="flex items-center gap-4">
              <div className="rounded-xl border border-primary/25 bg-primary/10 p-3 text-primary shadow-inner shrink-0">
                <Clock className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted">
                  Showroom Timings
                </p>
                <p className="mt-0.5 font-bold text-fg text-sm sm:text-base">
                  {contact.hours}
                </p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 text-xs font-bold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Open Everyday
            </span>
          </div>
        </div>

        {/* Embedded Google Map */}
        {contact.mapEmbedSrc ? (
          <div className="mt-12 w-full text-left">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-showroom aspect-[16/9] max-h-[380px] w-full">
              <iframe
                title="Abdullah Light House Location Map"
                src={contact.mapEmbedSrc}
                className="h-full w-full border-0 grayscale-[25%] contrast-110"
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
