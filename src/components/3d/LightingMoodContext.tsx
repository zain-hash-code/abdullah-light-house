"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type LightingMood = "luxury-gold" | "warm-amber" | "crystal-white";

export interface MoodSettings {
  name: string;
  label: string;
  kelvin: string;
  colorHex: string;
  glowColor: string;
  ambientHex: string;
  description: string;
}

export const MOODS: Record<LightingMood, MoodSettings> = {
  "luxury-gold": {
    name: "Royal Gold",
    label: "Royal Gold (2700K)",
    kelvin: "2700K",
    colorHex: "#d4af37",
    glowColor: "rgba(212, 175, 55, 0.45)",
    ambientHex: "#14110d",
    description: "Curated warm champagne & polished brass showroom luster",
  },
  "warm-amber": {
    name: "Warm Amber",
    label: "Warm Amber (2200K)",
    kelvin: "2200K",
    colorHex: "#f59e0b",
    glowColor: "rgba(245, 158, 11, 0.5)",
    ambientHex: "#161008",
    description: "Intimate drawing room incandescent candlelight warmth",
  },
  "crystal-white": {
    name: "Crystal Day",
    label: "Crystal Day (4000K)",
    kelvin: "4000K",
    colorHex: "#e2d490",
    glowColor: "rgba(235, 222, 160, 0.38)",
    ambientHex: "#0e1116",
    description: "Crisp crystalline diamond refraction & daylight clarity",
  },
};

interface LightingMoodContextType {
  mood: LightingMood;
  setMood: (mood: LightingMood) => void;
  current: MoodSettings;
}

const LightingMoodContext = createContext<LightingMoodContextType>({
  mood: "luxury-gold",
  setMood: () => {},
  current: MOODS["luxury-gold"],
});

export function LightingMoodProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMood] = useState<LightingMood>("luxury-gold");

  useEffect(() => {
    const root = document.documentElement;
    const settings = MOODS[mood];
    root.style.setProperty("--color-primary", settings.colorHex);
    root.style.setProperty("--glow-ambient", settings.glowColor);
    root.style.setProperty("--ambient-backdrop", settings.ambientHex);
  }, [mood]);

  return (
    <LightingMoodContext.Provider value={{ mood, setMood, current: MOODS[mood] }}>
      {children}
    </LightingMoodContext.Provider>
  );
}

export function useLightingMood() {
  return useContext(LightingMoodContext);
}
