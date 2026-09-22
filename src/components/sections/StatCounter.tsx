// Section: WhyChooseUs (Showroom Spec Plaque Stat Counter)
"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/types";

function parseValue(
  value: string,
):
  | { kind: "numeric"; target: number; suffix: string }
  | { kind: "text"; display: string } {
  const trimmed = value.trim();
  const m = trimmed.match(/^(\d+)(\+|%)?$/);
  if (!m) {
    return { kind: "text", display: trimmed };
  }
  return {
    kind: "numeric",
    target: parseInt(m[1], 10),
    suffix: m[2] ?? "",
  };
}

export function StatCounter({ stat }: { stat: Stat }) {
  const parsed = parseValue(stat.value);
  const [display, setDisplay] = useState(
    parsed.kind === "numeric" ? 0 : parsed.display,
  );
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const p = parseValue(stat.value);
    if (p.kind !== "text") {
      setDisplay(0);
    } else {
      setDisplay(p.display);
    }
    started.current = false;
  }, [stat.value]);

  useEffect(() => {
    const p = parseValue(stat.value);
    if (p.kind !== "numeric") return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(p.target);
      return;
    }

    const el = ref.current;
    if (!el) return;
    const target = p.target;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started.current) return;
        started.current = true;
        const duration = 1200;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - t) ** 3;
          setDisplay(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [stat.value]);

  return (
    <div
      ref={ref}
      className="spec-plate group relative flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:border-primary/40 hover:bg-surface/95 hover:shadow-showroom-hover"
    >
      {/* Corner Fastener Rivets */}
      <span className="absolute left-2.5 top-2.5 h-1.5 w-1.5 rounded-full border border-primary/40 bg-stone-900" />
      <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full border border-primary/40 bg-stone-900" />
      <span className="absolute bottom-2.5 left-2.5 h-1.5 w-1.5 rounded-full border border-primary/40 bg-stone-900" />
      <span className="absolute bottom-2.5 right-2.5 h-1.5 w-1.5 rounded-full border border-primary/40 bg-stone-900" />

      {/* Micro Spec Tag Header */}
      <div className="mb-2 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-primary/70">
        <span>SPEC REGISTER</span>
      </div>

      {/* Engraved Metallic Counter */}
      <p className="font-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl drop-shadow-sm transition-transform duration-300 group-hover:scale-105">
        {parsed.kind === "numeric"
          ? `${display}${parsed.suffix}`
          : parsed.display}
      </p>

      {/* Metric Label */}
      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-fg/90">
        {stat.label}
      </p>

      <span className="mt-2 text-[10px] text-muted/70 font-mono">
        Bahawalpur Showroom Verified
      </span>
    </div>
  );
}
