// Section: WhyChooseUs (animated stat)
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

    // Respect reduced motion preferences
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
      { threshold: 0.3 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [stat.value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-4xl text-primary sm:text-5xl">
        {parsed.kind === "numeric"
          ? `${display}${parsed.suffix}`
          : parsed.display}
      </p>
      <p className="mt-2 text-sm text-muted">{stat.label}</p>
    </div>
  );
}
