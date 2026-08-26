// Section: Navbar
"use client";

import { Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { siteConfig } from "@/lib/metadata";

export function Navbar() {
  const { site, social, contact, footer } = siteConfig;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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
    ? "border-b border-line/80 bg-surface/90 shadow-nav backdrop-blur-xl"
    : "border-b border-transparent bg-surface/70 backdrop-blur-md";

  return (
    <header
      className={`sticky top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-[background-color,box-shadow,border-color] duration-300 ease-smooth ${navClass}`}
    >
      <div
        className={`relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 ${
          open ? "z-[100]" : "z-10"
        }`}
      >
        {/* Brand Logo with 3D Crystal Sparkle */}
        <Link
          href="#hero"
          className="group flex min-w-0 flex-col focus-visible:outline-none"
        >
          <span className="flex items-center gap-1.5 truncate font-heading text-lg font-bold tracking-tight text-fg transition group-hover:text-primary sm:text-xl md:text-2xl">
            <span className="text-primary transition-transform duration-300 group-hover:rotate-12">✦</span>
            {site.name}
          </span>
          <span className="hidden truncate text-[11px] font-medium tracking-wide text-muted sm:block">
            {site.tagline}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden items-center gap-1.5 rounded-full border border-line/80 bg-surface/80 px-4 py-1.5 shadow-sm backdrop-blur-md md:flex"
          aria-label="Primary"
        >
          {footer.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-full px-3.5 py-1.5 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              <span className="relative z-10">{link.label}</span>
              <span
                className="absolute inset-x-2 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 ease-smooth group-hover:scale-x-100"
                aria-hidden
              />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2 text-xs font-semibold text-fg shadow-sm transition hover:border-primary/40 hover:text-primary hover:shadow-card"
          >
            <Phone className="h-3.5 w-3.5 text-primary" />
            <span className="hidden lg:inline">{contact.phone}</span>
            <span className="lg:hidden">Call</span>
          </a>

          <a
            href={social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-stone-950 shadow-glow transition-all duration-300 ease-smooth hover:bg-primary-hover hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden />
            {site.navWhatsappLabel}
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="inline-flex h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 touch-manipulation items-center justify-center rounded-xl border border-line bg-surface/90 text-fg transition hover:border-primary/40 hover:bg-primary-soft md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden />
          ) : (
            <Menu className="h-5 w-5" aria-hidden />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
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
          className={`absolute inset-0 bg-stone-950/40 backdrop-blur-[3px] transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeMenu}
        />
        <div
          tabIndex={-1}
          className={`absolute right-0 top-0 flex max-h-[100dvh] w-[min(100vw-1rem,22rem)] flex-col overflow-y-auto overscroll-contain border-l border-line bg-surface p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(5rem,calc(env(safe-area-inset-top,0px)+4rem))] shadow-card-hover transition-transform duration-300 ease-smooth touch-pan-y ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-4 rounded-2xl border border-primary/20 bg-primary-soft p-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <p className="text-xs font-semibold text-fg">Showroom Open in Bahawalpur</p>
            </div>
            <p className="mt-1 text-[11px] text-muted">{contact.hours}</p>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            {footer.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                className="rounded-xl px-3.5 py-3 text-base font-medium text-fg transition hover:bg-secondary hover:text-primary active:bg-secondary/80"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={social.whatsapp}
              tabIndex={open ? 0 : -1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-stone-950 shadow-glow transition hover:bg-primary-hover"
              onClick={closeMenu}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
              {site.navWhatsappLabel} Consultation
            </a>

            <a
              href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
              tabIndex={open ? 0 : -1}
              className="inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg transition hover:border-primary hover:text-primary"
              onClick={closeMenu}
            >
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              Call {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
