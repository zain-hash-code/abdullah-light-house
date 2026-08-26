// Section: FeaturedProducts
import { siteConfig } from "@/lib/metadata";
import { getProducts } from "@/lib/contentful";
import type { Product } from "@/types";
import { ProductFilterClient } from "./ProductFilterClient";

export async function FeaturedProducts({
  initialProducts,
}: {
  initialProducts?: Product[];
} = {}) {
  const { featuredProducts, social } = siteConfig;
  const products = initialProducts ?? (await getProducts());

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-20 border-t border-line/80 bg-surface py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <h2 id="products-heading" className="section-title">
            {featuredProducts.heading}
          </h2>
          <p className="mt-4 max-w-xl text-muted">{featuredProducts.subtitle}</p>
          <div className="section-rule-muted" aria-hidden />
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
