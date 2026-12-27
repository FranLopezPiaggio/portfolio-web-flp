'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useI18n } from '@/shared/i18n';
import { DUR, EASE_OUT_EXPO } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { METHODOLOGY_COPY } from '@/data/i18n/methodology';
import { WORK_FORMATS } from '@/modules/methodology/data/workFormats';

export function WorkFormatFaq() {
  const { t } = useI18n();
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-20 grid gap-8 border-t border-rule pt-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <h3 className="text-2xl font-semibold tracking-tight text-ink">
          {t(METHODOLOGY_COPY.faqTitle)}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-3">
          {t(METHODOLOGY_COPY.faqDescription)}
        </p>
      </div>

      <div className="divide-y divide-rule border-y border-rule lg:col-span-8">
        {WORK_FORMATS.map((item) => {
          const isOpen = openId === item.id;
          const buttonId = `work-format-${item.id}-button`;
          const panelId = `work-format-${item.id}-panel`;

          return (
            <div key={item.id}>
              <h4>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-ink-2 transition-colors hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{t(item.question)}</span>
                  <Plus
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-ink-4 ${
                      isOpen ? 'rotate-45' : ''
                    } ${prefersReducedMotion ? '' : 'transition-transform duration-200'}`}
                  />
                </button>
              </h4>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: prefersReducedMotion ? 0 : DUR.fast, ease: EASE_OUT_EXPO }}
                  >
                    <p className="max-w-2xl pr-8 pb-6 text-sm leading-relaxed text-ink-3">
                      {t(item.answer)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
