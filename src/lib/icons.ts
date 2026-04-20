import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Clock,
  RotateCcw,
  Shield,
  Sparkles,
  Tag,
  Users,
} from "lucide-react";
import type { Feature, TrustPoint } from "@/types";

const featureIconMap: Record<string, LucideIcon> = {
  Sparkles,
  BadgeCheck,
  Tag,
  RotateCcw,
};

const trustIconMap: Record<string, LucideIcon> = {
  Shield,
  Users,
  Clock,
};

export function getFeatureIcon(name: Feature["icon"]): LucideIcon {
  return featureIconMap[name] ?? Sparkles;
}

export function getTrustIcon(name: TrustPoint["icon"]): LucideIcon {
  return trustIconMap[name] ?? Shield;
}
