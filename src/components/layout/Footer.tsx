// Section: Footer
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
    <footer className="border-t border-line/90 bg-gradient-to-b from-secondary/50 to-secondary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link
              href="#hero"
              className="font-heading text-xl font-semibold tracking-tight text-fg transition hover:text-primary"
            >
              ✦ {site.name}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {footer.tagline}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-fg">
              {footer.quickLinksTitle}
            </h2>
            <ul className="mt-5 space-y-2.5">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-muted transition hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-fg">
              {footer.contactTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  className="min-w-0 break-words font-medium transition hover:text-primary"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <a
                  href={`mailto:${contact.email}`}
                  className="min-w-0 break-all font-medium transition hover:text-primary sm:break-words"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span>{contact.address}</span>
              </li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              {social.facebook?.trim() ? (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:border-primary/30 hover:text-primary hover:shadow-card"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              ) : null}
              {social.instagram?.trim() ? (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:border-primary/30 hover:text-primary hover:shadow-card"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              ) : null}
              {social.tiktok?.trim() ? (
                <a
                  href={social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:border-primary/30 hover:text-primary hover:shadow-card"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-5 w-5" />
                </a>
              ) : null}
              <a
                href={social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-surface p-2.5 text-muted shadow-sm transition hover:border-primary/30 hover:text-primary hover:shadow-card"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line/80 pt-10 text-center text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>{footer.copyright}</p>
          <p className="font-medium">{footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
