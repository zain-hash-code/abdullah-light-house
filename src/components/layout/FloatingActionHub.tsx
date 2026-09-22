"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ArrowUp, Phone, SlidersHorizontal } from "lucide-react";
import { useLightingMood, MOODS, type LightingMood } from "../3d/LightingMoodContext";
import { siteConfig } from "@/lib/metadata";

export function FloatingActionHub() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showMoodMenu, setShowMoodMenu] = useState(false);
  const { mood, setMood, current } = useLightingMood();
  const { social, contact } = siteConfig;

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 1. Mobile Persistent Sticky Action Bar (< md) */}
      <aside
        aria-label="Mobile Quick Contact Bar"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-line bg-page/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden shadow-[0_-4px_25px_rgba(0,0,0,0.85)]"
      >
        <div className="mx-auto flex max-w-md items-center gap-3">
          {/* Direct Call Button */}
          <a
            href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
            aria-label="Call store"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-surface px-4 py-3 text-xs font-bold text-fg shadow-spec active:scale-95"
          >
            <Phone className="h-4 w-4 text-primary" />
            <span>Call Showroom</span>
          </a>

          {/* WhatsApp Primary Consultation Button */}
          <a
            href={social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp showroom"
            className="flex-[1.2] inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-glow active:scale-95"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-200" />
            </span>
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </aside>

      {/* 2. Desktop Floating Action Hub (md:flex) */}
      <aside
        aria-label="Quick Actions and Lighting Controls"
        className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 sm:bottom-8 sm:right-8"
      >
        {/* Mood Switch Menu (Expanded) */}
        {showMoodMenu && (
          <div className="flex flex-col gap-1.5 rounded-2xl border border-primary/30 bg-surface/95 p-3 shadow-showroom-hover backdrop-blur-md animate-fade-up">
            <p className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-primary">
              Showroom Lighting Mood
            </p>
            {(Object.keys(MOODS) as LightingMood[]).map((key) => {
              const m = MOODS[key];
              const active = mood === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setMood(key);
                    setShowMoodMenu(false);
                  }}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-primary text-stone-950 shadow-glow font-bold"
                      : "text-fg hover:bg-white/5"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full ring-1 ring-white/20"
                    style={{ backgroundColor: m.colorHex }}
                  />
                  <span>{m.name}</span>
                  <span className="text-[10px] font-mono text-muted/80 ml-auto">
                    {m.kelvin}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {/* Ambient Mood Toggle Button */}
          <button
            type="button"
            onClick={() => setShowMoodMenu((v) => !v)}
            aria-label={`Current ambient mood: ${current.name}. Click to change.`}
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 bg-surface/90 text-primary shadow-spec backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary hover:shadow-showroom-hover active:scale-95"
            title={`Lighting Mood: ${current.name} (${current.kelvin})`}
          >
            <SlidersHorizontal className="h-4 w-4 transition duration-300 group-hover:rotate-90" />
          </button>

          {/* Desktop Direct Call Button */}
          <a
            href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
            aria-label="Call showroom directly"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/90 text-fg shadow-spec backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:text-primary hover:shadow-showroom-hover active:scale-95"
          >
            <Phone className="h-4 w-4 text-primary" />
          </a>

          {/* Desktop WhatsApp Float Button with Ripple Glow */}
          <a
            href={social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Direct WhatsApp Consultation"
            className="group relative flex h-13 w-13 min-h-[50px] min-w-[50px] items-center justify-center rounded-full bg-emerald-600 text-white shadow-glow transition-all duration-300 hover:scale-105 hover:bg-emerald-500 hover:shadow-showroom-hover active:scale-95"
          >
            <span className="absolute -inset-1 animate-ping rounded-full bg-emerald-500/30 duration-1000" />
            <MessageCircle className="relative h-6 w-6" />
          </a>
        </div>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-muted shadow-spec backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:text-fg hover:shadow-showroom-hover active:scale-95"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </aside>
    </>
  );
}
