// Section: Gallery
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { siteConfig } from "@/lib/metadata";

export function Gallery() {
  const { gallery } = siteConfig;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 border-t border-line/80 bg-secondary/80 py-20 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <h2 id="gallery-heading" className="section-title">
            {gallery.heading}
          </h2>
          <p className="mt-4 text-muted">{gallery.subheading}</p>
          <div className="section-rule" aria-hidden />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.images.map((img) => (
            <figure
              key={img.src}
              className="group relative mb-0 overflow-hidden rounded-2xl border border-line/90 bg-surface shadow-card transition duration-300 hover:border-primary/20 hover:shadow-card-hover"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition duration-500 ease-smooth group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
                <figcaption className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-fg/90 via-fg/35 to-transparent opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="flex w-full items-center justify-between gap-2 p-4 text-sm font-medium text-white">
                    {img.alt}
                    <ZoomIn className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
