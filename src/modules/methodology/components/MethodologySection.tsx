'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useI18n } from '@/shared/i18n';
import { DUR, EASE_OUT_EXPO } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { METHODOLOGY_COPY } from '@/data/i18n/methodology';
import { METHODOLOGY_STEPS } from '@/modules/methodology/data/steps';
import { WorkFormatFaq } from '@/modules/methodology/components/WorkFormatFaq';
import { ScrollSection } from '@/shared/ui';

export function MethodologySection() {
  const { t } = useI18n();
  const [selectedStep, setSelectedStep] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStepData = METHODOLOGY_STEPS[selectedStep];
  const fadeDuration = prefersReducedMotion ? 0 : DUR.fast;

  return (
    <ScrollSection id="metodologia">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {t(METHODOLOGY_COPY.title)}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-3">
          {t(METHODOLOGY_COPY.description)}
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-7">
          <ol className="border-t border-rule">
            {METHODOLOGY_STEPS.map((step, idx) => {
              const isSelected = selectedStep === idx;
              return (
                <li key={step.number}>
                  <button
                    type="button"
                    onClick={() => setSelectedStep(idx)}
                    aria-current={isSelected ? 'step' : undefined}
                    className={`group relative w-full border-b border-rule px-5 py-6 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isSelected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-px transition-colors ${
                        isSelected ? 'bg-accent' : 'bg-transparent'
                      }`}
                    />
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isSelected ? 'text-accent' : 'text-ink-4'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3
                            className={`text-base font-semibold tracking-tight transition-colors sm:text-lg ${
                              isSelected ? 'text-ink' : 'text-ink-2 group-hover:text-ink'
                            }`}
                          >
                            {t(step.title)}
                          </h3>
                          <span className="font-mono text-[11px] text-ink-4 tabular-nums whitespace-nowrap">
                            {t(step.duration)}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-ink-3">{t(step.summary)}</p>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="rounded-xl border border-rule bg-surface p-8 sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepData.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: fadeDuration, ease: EASE_OUT_EXPO }}
              >
                <div className="flex items-center justify-between gap-4 text-xs text-ink-4">
                  <span className="font-mono tabular-nums">{t(METHODOLOGY_COPY.stepLabel)} {activeStepData.number}</span>
                  <span className="font-mono tabular-nums">{t(activeStepData.duration)}</span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
                  {t(activeStepData.title)}
                </h3>

                <div className="mt-8 border-t border-rule pt-6">
                  <h4 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                    {t(METHODOLOGY_COPY.deliverables)}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {activeStepData.deliverables.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-snug text-ink-2"
                      >
                        <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-accent" />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-rule pt-5">
                  <h4 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                    {t(METHODOLOGY_COPY.clientRole)}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-3">
                    {t(activeStepData.clientRole)}
                  </p>
                </div>

                <div className="mt-9 flex items-center justify-between gap-3 border-t border-rule pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedStep((prev) =>
                        prev === 0 ? METHODOLOGY_STEPS.length - 1 : prev - 1
                      )
                    }
                    className="min-h-[44px] rounded-md border border-rule-strong px-4 py-2 text-xs font-medium text-ink-2 whitespace-nowrap transition-colors hover:border-white/25 hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t(METHODOLOGY_COPY.previous)}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedStep((prev) => (prev + 1) % METHODOLOGY_STEPS.length)
                    }
                    className="min-h-[44px] rounded-md bg-white px-4 py-2 text-xs font-semibold text-canvas whitespace-nowrap transition-colors hover:bg-ink-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t(METHODOLOGY_COPY.next)}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <WorkFormatFaq />
    </ScrollSection>
  );
}
