"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, MessageCircle, Share2, Check } from "lucide-react";
import type { GalleryImage } from "@/types";

interface GalleryLightboxProps {
  images: GalleryImage[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
  whatsappUrl: string;
}

export function GalleryLightbox({
  images,
  initialIndex,
  isOpen,
  onClose,
  whatsappUrl,
}: GalleryLightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIndex(initialIndex);
    setIsZoomed(false);
  }, [initialIndex]);

  const handlePrev = useCallback(() => {
    setIsZoomed(false);
    setIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setIsZoomed(false);
    setIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isOpen || !images[index]) return null;

  const currentImg = images[index];
  const enquireMessage = `Hi Abdullah Light House, I am inquiring about this showroom piece: ${currentImg.alt}`;
  const whatsappHref = `${whatsappUrl.split("?")[0]}?text=${encodeURIComponent(enquireMessage)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Image Viewer"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-stone-950/92 backdrop-blur-xl animate-fade-in"
    >
      {/* Top Toolbar */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between p-4 sm:p-6 bg-gradient-to-b from-stone-950/80 to-transparent">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-primary/30 bg-stone-900/80 px-3 py-1 text-xs font-semibold text-primary">
            {index + 1} / {images.length}
          </span>
          <p className="hidden max-w-md truncate text-xs font-medium text-stone-300 sm:block">
            {currentImg.alt}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsZoomed((v) => !v)}
            aria-label={isZoomed ? "Zoom out" : "Zoom in"}
            className="rounded-full border border-stone-700/80 bg-stone-900/80 p-2.5 text-stone-200 shadow-md transition hover:border-primary/50 hover:text-primary"
          >
            {isZoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share image link"
            className="rounded-full border border-stone-700/80 bg-stone-900/80 p-2.5 text-stone-200 shadow-md transition hover:border-primary/50 hover:text-primary"
          >
            {copied ? <Check className="h-5 w-5 text-emerald-400" /> : <Share2 className="h-5 w-5" />}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-stone-950 shadow-glow transition hover:bg-primary-hover sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            Enquire
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="rounded-full border border-stone-700/80 bg-stone-900/80 p-2.5 text-stone-200 shadow-md transition hover:border-red-400 hover:text-red-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Image Container */}
      <div className="relative flex h-[82vh] w-[92vw] max-w-5xl items-center justify-center p-2 sm:p-6">
        <div
          className={`relative h-full w-full transition-transform duration-300 ease-smooth ${
            isZoomed ? "scale-125 cursor-zoom-out" : "scale-100 cursor-zoom-in"
          }`}
          onClick={() => setIsZoomed((v) => !v)}
        >
          <Image
            src={currentImg.src}
            alt={currentImg.alt}
            fill
            className="object-contain"
            sizes="95vw"
            priority
          />
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-stone-700/70 bg-stone-900/70 p-3 text-stone-200 backdrop-blur-sm transition hover:border-primary/60 hover:bg-primary hover:text-stone-950 sm:left-6"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next image"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-stone-700/70 bg-stone-900/70 p-3 text-stone-200 backdrop-blur-sm transition hover:border-primary/60 hover:bg-primary hover:text-stone-950 sm:right-6"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Bottom Caption Bar */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-stone-950/90 via-stone-950/60 to-transparent text-center">
        <p className="mx-auto max-w-2xl text-sm font-medium text-stone-200">
          {currentImg.alt}
        </p>
        <div className="mt-3 flex items-center justify-center gap-3 sm:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-stone-950 shadow-glow"
          >
            <MessageCircle className="h-4 w-4" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
