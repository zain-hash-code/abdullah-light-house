import type { Metadata } from "next";
import type { SiteConfig } from "@/types";
import siteConfigJson from "@/data/metadata.json";

export const siteConfig = siteConfigJson as SiteConfig;

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

export function absoluteUrl(path: string): string {
  const base = siteConfig.site.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

function parseOpeningHours(hours: string): {
  dayOfWeek: string[];
  opens: string;
  closes: string;
} | null {
  const normalized = hours.replace(/–|—/g, "-").toLowerCase();
  const to24 = (h: string, p: string) => {
    let hr = parseInt(h, 10);
    const pl = p.toLowerCase();
    if (pl === "pm" && hr !== 12) hr += 12;
    if (pl === "am" && hr === 12) hr = 0;
    return `${hr.toString().padStart(2, "0")}:00`;
  };

  const daily = normalized.match(
    /(?:mon|daily)\s*-\s*sun:\s*(\d{1,2})\s*(am|pm)\s*-\s*(\d{1,2})\s*(am|pm)/i,
  );
  if (daily) {
    const [, openH, openP, closeH, closeP] = daily;
    const days = [
      "https://schema.org/Monday",
      "https://schema.org/Tuesday",
      "https://schema.org/Wednesday",
      "https://schema.org/Thursday",
      "https://schema.org/Friday",
      "https://schema.org/Saturday",
      "https://schema.org/Sunday",
    ];
    return {
      dayOfWeek: days,
      opens: to24(openH, openP),
      closes: to24(closeH, closeP),
    };
  }

  const m = normalized.match(
    /mon\s*-\s*sat:\s*(\d{1,2})\s*(am|pm)\s*-\s*(\d{1,2})\s*(am|pm)/i,
  );
  if (!m) return null;
  const [, openH, openP, closeH, closeP] = m;
  return {
    dayOfWeek: [
      "https://schema.org/Monday",
      "https://schema.org/Tuesday",
      "https://schema.org/Wednesday",
      "https://schema.org/Thursday",
      "https://schema.org/Friday",
      "https://schema.org/Saturday",
    ],
    opens: to24(openH, openP.toLowerCase()),
    closes: to24(closeH, closeP.toLowerCase()),
  };
}

export function buildLocalBusinessJsonLd(): Record<string, unknown> {
  const { site, contact, seo, social } = siteConfig;
  const hours = parseOpeningHours(contact.hours);
  const addressParts = contact.address.split(",").map((s) => s.trim());
  const addressCountry = addressParts[addressParts.length - 1] ?? "Pakistan";
  const postalCode = addressParts.find((p) => /^\d{5,6}$/.test(p));
  const localityPart =
    addressParts.find((p) => /bahawalpur|multan|lahore|karachi/i.test(p)) ??
    "Bahawalpur";
  const beforePostalIdx = postalCode
    ? addressParts.indexOf(postalCode)
    : addressParts.length - 1;
  const streetAddress = addressParts
    .slice(0, beforePostalIdx)
    .filter((p) => p.toLowerCase() !== localityPart.toLowerCase())
    .join(", ");

  const sameAs = [
    social.facebook,
    social.instagram,
    social.tiktok,
    social.whatsapp,
  ].filter(Boolean);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LightingStore",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: contact.phone.replace(/[^\d+]/g, ""),
    email: contact.email,
    image: absoluteUrl(seo.ogImage),
    priceRange: "$$",
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: streetAddress || contact.address,
      addressLocality: localityPart,
      ...(postalCode ? { postalCode } : {}),
      addressCountry,
    },
  };

  if (hours) {
    jsonLd.openingHoursSpecification = {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.dayOfWeek,
      opens: hours.opens,
      closes: hours.closes,
    };
  }

  return jsonLd;
}

export function buildPageMetadata(): Metadata {
  const { site, seo } = siteConfig;
  const metadataBase = new URL(site.url);
  const ogImage = absoluteUrl(seo.ogImage);

  return {
    metadataBase,
    title: seo.title,
    description: seo.metaDescription,
    keywords: seo.keywords,
    authors: [{ name: site.name }],
    creator: site.name,
    robots: { index: true, follow: true },
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: site.locale.replace("_", "-"),
      url: site.url,
      siteName: site.name,
      title: seo.title,
      description: seo.metaDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: site.name,
        },
      ],
    },
    twitter: {
      card: seo.twitterCard,
      title: seo.title,
      description: seo.metaDescription,
      images: [ogImage],
    },
  };
}
