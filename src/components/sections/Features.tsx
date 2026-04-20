// Section: Features
import { siteConfig } from "@/lib/metadata";
import { getFeatureIcon } from "@/lib/icons";

export function Features() {
  const { featuresSection, features } = siteConfig;

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 border-t border-line/80 bg-secondary/80 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <h2 id="features-heading" className="section-title">
            {featuresSection.heading}
          </h2>
          <div className="section-rule" aria-hidden />
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = getFeatureIcon(feature.icon);
            return (
              <li key={feature.title}>
                <article className="glass-card group flex h-full flex-col gap-4 p-6 duration-300 hover:border-primary/25 hover:shadow-card-hover">
                  <div className="inline-flex rounded-xl border border-primary/15 bg-primary-soft p-3.5 text-primary transition duration-300 group-hover:border-primary/25 group-hover:bg-primary-muted">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-fg">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
