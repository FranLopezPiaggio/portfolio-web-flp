"use client";

import { NAV_ITEMS } from "@/modules/navigation/data/navItems";
import type { SectionId } from "@/shared/types/section";

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050506]/90">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between lg:px-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("inicio");
          }}
          className="font-display text-base font-semibold tracking-tight text-white"
        >
          flp-dev
        </a>

        <nav
          aria-label="Navegación de pie de página"
          className="flex flex-wrap items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="text-xs text-[#8E8E98] whitespace-nowrap transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-[#8E8E98] tabular-nums">
          © {new Date().getFullYear()} flp-dev
        </p>
      </div>
    </footer>
  );
}
