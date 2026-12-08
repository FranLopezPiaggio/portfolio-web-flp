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
import type { SectionId } from "@/shared/types/section";

interface NavbarProps {
  activeSection?: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  homeHref?: string;
}

export function Navbar({ activeSection, onNavigate, homeHref = '' }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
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

  const navLinks = NAV_ITEMS.filter((item) => item.id !== 'contacto');
  const sectionHref = (sectionId: SectionId) => `${homeHref}#${sectionId}`;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-white/[0.09] bg-canvas/72 backdrop-blur-xl"
          : "border-b border-white/[0.05] bg-canvas/40 backdrop-blur-md"
      }`}
    >
      {/* Strict 3-zone Top Bar Contract */}
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href={sectionHref('inicio')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("inicio");
          }}
          className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          flp-dev
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={sectionHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  isActive ? "text-ink" : "text-ink-3 hover:text-ink"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-[21px] left-0 h-px transition-opacity duration-200 ${
                    isActive ? "bg-white opacity-100" : "bg-white/40 opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ responsive menu toggle on mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick("contacto")}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-cta px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            Hablemos
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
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

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-px origin-left bg-gradient-to-r from-white/40 via-[#3B82F6] to-white"
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/[0.09] bg-canvas/95 px-6 py-5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => {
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
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick("contacto")}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md bg-cta px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap cursor-pointer"
              >
                Hablemos
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
