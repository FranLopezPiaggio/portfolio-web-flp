'use client';

import { MARQUEE_ITEMS, MARQUEE_COPY } from '@/data/i18n/marquee';
import { useI18n } from '@/shared/i18n';

export function Marquee() {
  const { t } = useI18n();

  return (
    <div
      aria-label={t(MARQUEE_COPY.label)}
      role="group"
      className="group overflow-hidden border-y border-rule py-5"
    >
      <div className="marquee-track flex w-max motion-reduce:animate-none motion-reduce:flex-wrap">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
            className="flex w-max items-center gap-10 pr-10"
          >
            {MARQUEE_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-display text-xl font-semibold tracking-tight text-ink-3">
                  {item}
                </span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink-4" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
