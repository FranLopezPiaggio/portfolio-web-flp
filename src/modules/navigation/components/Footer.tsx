"use client";

import Link from "next/link";
import { NAV_ITEMS } from "@/modules/navigation/data/navItems";
import type { SectionId } from "@/shared/types/section";

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
  homeHref?: string;
}

export function Footer({ onNavigate, homeHref = '' }: FooterProps) {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.18em] text-ink-4 uppercase">
              Siguiente paso
            </p>
            <p className="mt-6 max-w-2xl text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-ink">
              Construyamos el próximo sistema.
            </p>
            <a
              href="mailto:hola@flp-dev.dev"
              className="mt-8 inline-flex min-h-[44px] items-center font-mono text-sm text-ink-2 underline decoration-rule-strong underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              hola@flp-dev.dev
            </a>
          </div>

          <nav aria-label="Navegación de pie de página" className="lg:col-span-4 lg:justify-self-end">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`${homeHref}#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="inline-flex min-h-[40px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-[40px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[40px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-integrations"
                  className="inline-flex min-h-[40px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Integraciones AI
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-rule pt-6 text-xs text-ink-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-sm font-semibold tracking-tight text-ink-2">
            flp-dev
          </span>
          <span>Buenos Aires · Madrid · Remoto</span>
          <span className="tabular-nums">© {new Date().getFullYear()} flp-dev</span>
        </div>
      </div>
    </footer>
  );
}
