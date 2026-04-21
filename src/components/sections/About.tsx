// Section: About
import { Phone, UserRound } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/metadata";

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
      className="relative scroll-mt-20 border-t border-line/80 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(201,168,76,0.06),transparent_65%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro max-w-3xl">
          <p className="chandelier-ornament mb-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium tracking-[0.25em]">
            <span aria-hidden>✦</span>
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary/40" />
            <span className="font-sans uppercase text-muted">{about.kicker}</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary/40" />
            <span aria-hidden>✦</span>
          </p>
          <h2 id="about-heading" className="section-title">
            {about.heading}
          </h2>
          <p className="mt-4 text-lg text-muted">{about.subheading}</p>
          <div className="section-rule" aria-hidden />
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-5 text-center">
          {about.story.map((paragraph, i) => (
            <p
              key={i}
              className="text-base leading-relaxed text-fg/90 sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {about.ownersTitle}
          </h3>
          <div className="section-rule-muted mx-auto mt-5" aria-hidden />
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {about.owners.map((owner) => (
            <li key={owner.name}>
              <article className="glass-card overflow-hidden transition duration-300 hover:border-primary/30 hover:shadow-card-hover">
                <div className="flex flex-col sm:flex-row">
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-gradient-to-br from-primary-soft via-secondary to-stone-200/80 sm:aspect-auto sm:h-56 sm:w-44 md:h-64 md:w-52">
                    {owner.image?.trim() ? (
                      <Image
                        src={owner.image}
                        alt={owner.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 208px"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="flex h-full min-h-[12rem] flex-col items-center justify-center gap-2 sm:min-h-56 md:min-h-64"
                        role="img"
                        aria-label={`Placeholder portrait for ${owner.name}`}
                      >
                        <div className="rounded-full border-2 border-primary/20 bg-surface/90 p-7 text-primary/55 shadow-inner">
                          <UserRound className="h-14 w-14 sm:h-16 sm:w-16" strokeWidth={1.2} aria-hidden />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                    <p className="font-heading text-xl font-semibold text-fg">
                      {owner.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-primary">
                      {owner.role}
                    </p>
                    {owner.phone?.trim() ? (
                      <p className="mt-3">
                        <a
                          href={pkPhoneHref(owner.phone)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-fg transition hover:text-primary"
                        >
                          <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                          {owner.phone.trim()}
                        </a>
                      </p>
                    ) : null}
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {owner.bio}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-14 max-w-2xl text-center font-medium text-fg/85">
          <span className="text-primary" aria-hidden>
            ✦{" "}
          </span>
          {about.showroomNote}
        </p>
      </div>
    </section>
  );
}
