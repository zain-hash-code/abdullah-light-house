// Section: Navbar
"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { siteConfig } from "@/lib/metadata";

export function Navbar() {
  const { site, social, footer } = siteConfig;
  const whatsappLabel = site.navWhatsappLabel;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navClass = scrolled
    ? "border-b border-line/80 bg-surface/90 shadow-nav backdrop-blur-md backdrop-saturate-150"
    : "border-b border-transparent bg-surface/75 backdrop-blur-md backdrop-saturate-150";

  return (
    <header
      className={`sticky top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-[background-color,box-shadow,border-color] duration-300 ease-smooth ${navClass}`}
    >
      {/* Toolbar stays above the mobile overlay so the menu toggle stays tappable */}
      <div
        className={`relative mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-6 lg:px-8 ${
          open ? "z-[100]" : "z-10"
        }`}
      >
        <Link
          href="#hero"
          className="group flex min-w-0 max-md:flex-1 flex-col focus-visible:outline-none"
        >
          <span className="truncate font-heading text-base font-semibold tracking-tight text-fg transition group-hover:text-primary sm:text-lg md:text-xl">
            ✦ {site.name}
          </span>
          <span className="hidden truncate text-xs font-medium text-muted sm:block">
            {site.tagline}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {footer.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              <span className="relative z-10">{link.label}</span>
              <span
                className="absolute inset-x-2 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-primary/80 transition-transform duration-300 ease-smooth group-hover:scale-x-100"
                aria-hidden
              />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={social.whatsapp}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-stone-950 shadow-glow transition-all duration-300 ease-smooth hover:bg-primary-hover hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            {whatsappLabel}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 touch-manipulation items-center justify-center rounded-lg text-fg transition hover:bg-primary-soft md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-6 w-6" aria-hidden />
          ) : (
            <Menu className="h-6 w-6" aria-hidden />
          )}
        </button>
      </div>

      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[90] md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <button
          type="button"
          aria-label="Close menu overlay"
          tabIndex={open ? 0 : -1}
          className={`absolute inset-0 bg-fg/25 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={closeMenu}
        />
        <div
          tabIndex={-1}
          className={`absolute right-0 top-0 flex max-h-[100dvh] w-[min(100vw-1rem,20rem)] flex-col overflow-y-auto overscroll-contain border-l border-line bg-surface p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(5rem,calc(env(safe-area-inset-top,0px)+3.75rem))] shadow-card-hover transition-transform duration-300 ease-smooth touch-pan-y ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            {footer.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                className="rounded-lg px-3 py-3 text-base font-medium text-fg transition hover:bg-secondary hover:text-primary active:bg-secondary/80"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={social.whatsapp}
            tabIndex={open ? 0 : -1}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-stone-950 shadow-glow transition hover:bg-primary-hover"
            onClick={closeMenu}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            {whatsappLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
