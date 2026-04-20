// Section: WhyChooseUs
import { siteConfig } from "@/lib/metadata";
import { getTrustIcon } from "@/lib/icons";
import { StatCounter } from "./StatCounter";

export function WhyChooseUs() {
  const { whyChooseUs } = siteConfig;

  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="scroll-mt-20 border-t border-line/80 bg-secondary/80 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <h2 id="why-heading" className="section-title">
            {whyChooseUs.heading}
          </h2>
          <div className="section-rule" aria-hidden />
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>

        <ul className="mt-20 grid gap-6 md:grid-cols-3">
          {whyChooseUs.points.map((point) => {
            const Icon = getTrustIcon(point.icon);
            return (
              <li key={point.title}>
                <article className="glass-card flex h-full gap-4 p-6 transition hover:border-primary/25 hover:shadow-card-hover">
                  <div className="shrink-0 rounded-xl border border-primary/15 bg-primary-soft p-3 text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-fg">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {point.description}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
