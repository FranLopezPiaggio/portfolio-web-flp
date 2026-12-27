"use client";

import { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/modules/navigation/data/navItems";
import { NAV_COPY } from "@/data/i18n/nav";
import { LOCALES, useI18n } from "@/shared/i18n";
import { SPRING_SNAPPY, EASE_OUT_EXPO, DUR } from "@/shared/motion/physics";
import { BrandLogo } from "@/shared/ui";
import type { SectionId } from "@/shared/types/section";

interface NavbarProps {
  activeSection?: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  homeHref?: string;
  showProgress?: boolean;
}

export function Navbar({ activeSection, onNavigate, homeHref = '', showProgress = true }: NavbarProps) {
  const { locale, setLocale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    ...SPRING_SNAPPY,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 16;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  const handleLinkClick = (sectionId: SectionId) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  const sectionHref = (sectionId: SectionId) => `${homeHref}#${sectionId}`;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-white/[0.09] bg-canvas/72 backdrop-blur-xl"
          : "border-b border-white/[0.05] bg-canvas/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-6 lg:px-8">
        <a
          href={sectionHref('inicio')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("inicio");
          }}
          aria-label={t(NAV_COPY.brandAlt)}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandLogo variant="white" className="h-6 w-auto sm:h-7" />
        </a>

        <nav
          aria-label={t(NAV_COPY.mainNav)}
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={sectionHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative inline-flex min-h-[44px] items-center text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  isActive ? "text-ink" : "text-ink-3 hover:text-ink"
                }`}
              >
                {t(item.label)}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-[10px] left-0 h-px transition-opacity duration-200 ${
                    isActive ? "bg-white opacity-100" : "bg-white/40 opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={t(NAV_COPY.language)}
            className="flex items-center rounded-md border border-rule bg-white/[0.03] p-0.5"
          >
            {LOCALES.map((code) => {
              const active = code === locale;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded px-2 text-[11px] font-semibold tracking-[0.08em] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {active && (
                    <motion.span
                      layoutId="locale-indicator"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 rounded bg-white/[0.12]"
                    />
                  )}
                  <span className={`relative ${active ? "text-ink" : "text-ink-3 hover:text-ink"}`}>
                    {code.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? t(NAV_COPY.closeMenu) : t(NAV_COPY.openMenu)}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/[0.1] bg-white/[0.03] text-ink md:hidden transition-colors duration-150 hover:bg-white/[0.08] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {showProgress && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-px origin-left bg-accent/70"
        />
      )}

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label={t(NAV_COPY.mobileNav)}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DUR.fast, ease: EASE_OUT_EXPO }}
            className="border-b border-white/[0.09] bg-canvas/95 px-6 py-5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={sectionHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex min-h-[44px] items-center border-b border-white/[0.06] text-base font-medium transition-colors ${
                      isActive ? "text-ink" : "text-ink-3"
                    }`}
                  >
                    {t(item.label)}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
