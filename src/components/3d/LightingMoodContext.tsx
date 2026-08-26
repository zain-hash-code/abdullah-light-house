"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type LightingMood = "luxury-gold" | "warm-amber" | "crystal-white";

interface MoodSettings {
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
    name: "Luxury Gold",
    label: "Royal 2700K",
    kelvin: "2700K",
    colorHex: "#b8943f",
    glowColor: "rgba(184, 148, 63, 0.4)",
    ambientHex: "#faf7f2",
    description: "Signature warm champagne and brushed brass luster",
  },
  "warm-amber": {
    name: "Warm Amber",
    label: "Cozy 2200K",
    kelvin: "2200K",
    colorHex: "#d97706",
    glowColor: "rgba(217, 119, 6, 0.45)",
    ambientHex: "#fbf6ef",
    description: "Intimate vintage candlelight glow for drawing rooms",
  },
  "crystal-white": {
    name: "Crystal Radiance",
    label: "Brilliant 4000K",
    kelvin: "4000K",
    colorHex: "#ca8a04",
    glowColor: "rgba(202, 138, 4, 0.35)",
    ambientHex: "#f8f9fa",
    description: "Crisp crystalline daylight brilliance",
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
