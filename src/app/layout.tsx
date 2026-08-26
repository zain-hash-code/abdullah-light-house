import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import {
  buildLocalBusinessJsonLd,
  buildPageMetadata,
  siteConfig,
} from "@/lib/metadata";
import { LightingMoodProvider } from "@/components/3d/LightingMoodContext";
import { ParticleField3D } from "@/components/3d/ParticleField3D";
import { FloatingActionHub } from "@/components/layout/FloatingActionHub";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata();
}

export const viewport: Viewport = {
  themeColor: siteConfig.site.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();
  const lang = siteConfig.site.locale.split("_")[0] || "en";

  return (
    <html lang={lang} className={`${inter.variable} ${display.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-page font-sans text-fg">
        <LightingMoodProvider>
          <a href="#main-content" className="skip-link">
            {siteConfig.site.skipToMainLabel}
          </a>
          <ParticleField3D />
          {children}
          <FloatingActionHub />
        </LightingMoodProvider>
      </body>
    </html>
  );
}
