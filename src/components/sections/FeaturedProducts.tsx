// Section: FeaturedProducts
import { siteConfig } from "@/lib/metadata";
import { ProductFilterClient } from "./ProductFilterClient";
import { Lamp } from "lucide-react";

export function FeaturedProducts() {
  const { featuredProducts, products, social } = siteConfig;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative scroll-mt-20 border-t border-line/60 bg-surface/30 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <div className="section-eyebrow mb-3">
            <Lamp className="h-3.5 w-3.5 text-primary" aria-hidden />
            <span>Showroom Floor Selection</span>
          </div>
          <h2 id="products-heading" className="section-title">
            {featuredProducts.heading}
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted sm:text-lg">
            {featuredProducts.subtitle}
          </p>
          <div className="section-rule" aria-hidden />
        </div>

        <ProductFilterClient
          products={products}
          section={featuredProducts}
          whatsappUrl={social.whatsapp}
        />
      </div>
    </section>
  );
}
