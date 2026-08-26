// Section: Gallery
"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { GalleryLightbox } from "../ui/GalleryLightbox";
import { Card3DTilt } from "../3d/Card3DTilt";

export function Gallery() {
  const { gallery, social } = siteConfig;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative scroll-mt-20 border-t border-line/80 bg-secondary/80 py-20 sm:scroll-mt-24 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <p className="chandelier-ornament mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="h-3 w-3" />
            Live Showroom Installations
            <Sparkles className="h-3 w-3" />
          </p>
          <h2 id="gallery-heading" className="section-title">
            {gallery.heading}
          </h2>
          <p className="mt-4 text-muted">{gallery.subheading}</p>
          <div className="section-rule" aria-hidden />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.images.map((img, idx) => (
            <div key={img.src}>
              <Card3DTilt maxTilt={6} scale={1.02} className="h-full">
                <figure
                  onClick={() => openLightbox(idx)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-line/90 bg-surface shadow-card transition-all duration-300 hover:border-primary/40 hover:shadow-card-hover"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-108"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />

                    {/* Gradient Overlay & Hover Caption */}
                    <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex items-center justify-between gap-3 text-white">
                        <span className="text-xs font-semibold line-clamp-2 drop-shadow-sm">
                          {img.alt}
                        </span>
                        <div className="rounded-full bg-primary/90 p-2 text-stone-950 shadow-glow">
                          <ZoomIn className="h-4 w-4" aria-hidden />
                        </div>
                      </div>
                    </figcaption>
                  </div>
                </figure>
              </Card3DTilt>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <GalleryLightbox
        images={gallery.images}
        initialIndex={selectedIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        whatsappUrl={social.whatsapp}
      />
    </section>
  );
}
