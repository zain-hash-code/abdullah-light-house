// Section: Testimonials
import { Star } from "lucide-react";
import { siteConfig } from "@/lib/metadata";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] ?? "";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

function hueFromName(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) {
    h = (h + name.charCodeAt(i) * (i + 1)) % 360;
  }
  return `hsl(${h} 48% 44%)`;
}

export function Testimonials() {
  const { testimonialsSection, testimonials } = siteConfig;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-line/80 bg-surface py-20 sm:scroll-mt-24 sm:py-28"
    >
      <span
        className="pointer-events-none absolute -left-4 top-6 font-heading text-[11rem] font-semibold leading-none text-primary/[0.06] sm:text-[15rem]"
        aria-hidden
      >
        “
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <h2 id="testimonials-heading" className="section-title">
            {testimonialsSection.heading}
          </h2>
          <p className="mt-4 text-muted">{testimonialsSection.subheading}</p>
          <div className="section-rule-muted" aria-hidden />
        </div>

        <ul className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-2 [-webkit-overflow-scrolling:touch] md:grid md:grid-cols-3 md:gap-8 md:overflow-visible">
          {testimonials.map((t) => (
            <li
              key={t.name}
              className="min-w-[min(100%,20rem)] shrink-0 snap-center md:min-w-0"
            >
              <article className="glass-card relative flex h-full flex-col gap-4 p-6 transition hover:border-primary/20 hover:shadow-card-hover">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white shadow-card ring-2 ring-white"
                    style={{ backgroundColor: hueFromName(t.name) }}
                  >
                    {initials(t.name)}
                  </div>
                  <div>
                    <p className="font-semibold text-fg">{t.name}</p>
                    <p className="text-xs text-muted">{t.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={`${t.name}-star-${i}`}
                      className={`h-4 w-4 ${i < t.rating ? "fill-primary text-primary" : "text-line"}`}
                      aria-hidden
                    />
                  ))}
                  <span className="sr-only">{t.rating} out of 5 stars</span>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  “{t.text}”
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
