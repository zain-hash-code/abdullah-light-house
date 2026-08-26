"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ArrowUp, Phone, Sparkles } from "lucide-react";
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
    <aside
      aria-label="Quick Actions and Lighting Controls"
      className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8"
    >
      {/* Mood Switch Menu (Expanded) */}
      {showMoodMenu && (
        <div className="flex flex-col gap-1.5 rounded-2xl border border-primary/30 bg-surface/95 p-2 shadow-card-hover backdrop-blur-md animate-fade-up">
          <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Ambient Light Mode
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
                className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-primary text-stone-950 shadow-glow"
                    : "text-fg hover:bg-secondary"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: m.colorHex }}
                />
                {m.name}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* Ambient Mood Toggle Button */}
        <button
          type="button"
          onClick={() => setShowMoodMenu((v) => !v)}
          aria-label={`Current ambient mood: ${current.name}. Click to change mood.`}
          className="group flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-surface/90 text-primary shadow-card backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary hover:shadow-card-hover active:scale-95"
          title={`Lighting Mood: ${current.name} (${current.kelvin})`}
        >
          <Sparkles className="h-5 w-5 transition duration-300 group-hover:rotate-45" />
        </button>

        {/* Call Button */}
        <a
          href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
          aria-label="Call store directly"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/90 text-fg shadow-card backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary/40 hover:text-primary hover:shadow-card-hover active:scale-95 sm:flex"
        >
          <Phone className="h-4 w-4" />
        </a>

        {/* WhatsApp Float Button with Ripple Glow */}
        <a
          href={social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Consultation"
          className="group relative flex h-13 w-13 min-h-[50px] min-w-[50px] items-center justify-center rounded-full bg-emerald-600 text-white shadow-glow transition-all duration-300 hover:scale-105 hover:bg-emerald-500 hover:shadow-card-hover active:scale-95"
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
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/85 text-muted shadow-card backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:text-fg hover:shadow-card-hover active:scale-95 animate-fade-in"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </aside>
  );
}
