"use client";

import Link from "next/link";
import { FOOTER_SECTION_ITEMS } from "@/modules/navigation/data/navItems";
import { FOOTER_COPY } from "@/data/i18n/footer";
import { NAV_COPY } from "@/data/i18n/nav";
import { useI18n } from "@/shared/i18n";
import { BrandLogo } from "@/shared/ui";
import type { SectionId } from "@/shared/types/section";

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
  homeHref?: string;
}

export function Footer({ onNavigate, homeHref = "" }: FooterProps) {
  const { t } = useI18n();

  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="max-w-2xl text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-ink">
              {t(FOOTER_COPY.headline)}
            </p>
            <a
              href="mailto:francolp.dev@gmail.com"
              className="mt-8 inline-flex min-h-[44px] items-center font-mono text-sm text-ink-2 underline decoration-rule-strong underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              francolp.dev@gmail.com
            </a>
          </div>

          <nav
            aria-label={t(NAV_COPY.footerNav)}
            className="lg:col-span-4 lg:justify-self-end"
          >
            <ul className="flex flex-col">
              {FOOTER_SECTION_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`${homeHref}#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {t(FOOTER_COPY.portfolio)}
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {t(FOOTER_COPY.blog)}
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-integrations"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-ink-3 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {t(FOOTER_COPY.aiIntegrations)}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-rule pt-6 text-xs text-ink-4 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo variant="white" className="h-5 w-auto" />
          <span>{t(FOOTER_COPY.location)}</span>
          <span className="tabular-nums">
            © {new Date().getFullYear()} flp-dev
          </span>
        </div>
      </div>
    </footer>
  );
}
