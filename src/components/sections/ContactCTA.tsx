// Section: ContactCTA
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/metadata";

export function ContactCTA() {
  const { cta, contact } = siteConfig;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-line/80 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary-soft via-page to-secondary/90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(184,148,63,0.14),transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="contact-heading"
          className="font-heading text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
        >
          {cta.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-muted">{cta.subheading}</p>
        <div className="section-rule mx-auto mt-6 max-w-none" aria-hidden />

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <a
            href={cta.primaryBtn.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary min-w-[12rem]"
          >
            {cta.primaryBtn.label}
          </a>
          <a
            href={cta.secondaryBtn.href}
            className="btn-secondary min-w-[12rem]"
          >
            {cta.secondaryBtn.label}
          </a>
        </div>

        <ul className="mt-16 grid gap-4 text-left text-sm sm:grid-cols-2">
          <li className="flex items-start gap-3 rounded-2xl border border-line/90 bg-surface/95 px-4 py-4 shadow-card backdrop-blur-sm transition hover:border-primary/20 hover:shadow-card-hover">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <div>
              <a
                href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                className="font-semibold text-fg transition hover:text-primary hover:underline"
              >
                {contact.phone}
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3 rounded-2xl border border-line/90 bg-surface/95 px-4 py-4 shadow-card backdrop-blur-sm transition hover:border-primary/20 hover:shadow-card-hover">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <a
              href={`mailto:${contact.email}`}
              className="min-w-0 break-all font-semibold text-fg transition hover:text-primary hover:underline sm:break-words"
            >
              {contact.email}
            </a>
          </li>
          <li className="flex items-start gap-3 rounded-2xl border border-line/90 bg-surface/95 px-4 py-4 shadow-card backdrop-blur-sm transition hover:border-primary/20 hover:shadow-card-hover sm:col-span-2">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span className="min-w-0 break-words font-medium leading-relaxed text-fg">
              {contact.address}
            </span>
          </li>
          <li className="flex items-start gap-3 rounded-2xl border border-line/90 bg-surface/95 px-4 py-4 shadow-card backdrop-blur-sm transition hover:border-primary/20 hover:shadow-card-hover sm:col-span-2">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span className="font-medium text-fg">{contact.hours}</span>
          </li>
        </ul>

        {contact.mapEmbedSrc ? (
          <div className="mt-14 w-full max-w-3xl text-left">
            <div className="overflow-hidden rounded-2xl border border-line/90 bg-surface shadow-card aspect-[4/3] min-h-[220px] sm:min-h-[280px]">
              <iframe
                title="Abdullah Light House on Google Maps"
                src={contact.mapEmbedSrc}
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {contact.mapUrl ? (
              <p className="mt-3 text-center text-sm">
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-4 transition hover:underline"
                >
                  Open in Google Maps
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
