// Section: Footer (Dark Showroom Atelier)
"use client";

import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Flame } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/metadata";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.14-1.25.61-2.48 1.36-3.47.97-1.25 2.45-2.14 4.1-2.43.47-.06.95-.07 1.42-.05.01-1.47 0-2.94.01-4.41z" />
    </svg>
  );
}

export function Footer() {
  const { site, contact, social, footer } = siteConfig;

  return (
    <footer className="relative border-t border-line/60 bg-[#080706] pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand Col */}
          <div>
            <Link
              href="#hero"
              className="flex items-center gap-2.5 font-heading text-2xl font-bold tracking-tight text-fg transition hover:text-primary"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary shadow-glow">
                <Flame className="h-4 w-4" />
              </span>
              <span>{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {footer.tagline}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-spec">
              <span>📍 Eid Gah Chowk, Bahawalpur</span>
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-fg">
              {footer.quickLinksTitle}
            </h3>
            <ul className="mt-5 space-y-2.5">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-primary"
                  >
                    <span className="text-primary/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary">
                      ›
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials Col */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-fg">
              {footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  className="font-semibold text-fg transition hover:text-primary"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all font-semibold transition hover:text-primary"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span>{contact.address}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {social.facebook?.trim() ? (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:scale-110 hover:border-primary/50 hover:text-primary hover:bg-surface-elevated"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              ) : null}
              {social.instagram?.trim() ? (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:scale-110 hover:border-primary/50 hover:text-primary hover:bg-surface-elevated"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              ) : null}
              {social.tiktok?.trim() ? (
                <a
                  href={social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:scale-110 hover:border-primary/50 hover:text-primary hover:bg-surface-elevated"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              ) : null}
              <a
                href={social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:scale-110 hover:border-primary/50 hover:text-primary hover:bg-surface-elevated"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col gap-3 border-t border-line/40 pt-8 text-center text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>{footer.copyright}</p>
          <p className="font-semibold text-fg/80">{footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
