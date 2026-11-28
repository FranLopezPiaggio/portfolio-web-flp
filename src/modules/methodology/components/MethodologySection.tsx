'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'motion/react';
import { METHODOLOGY_STEPS } from '@/modules/methodology/data/steps';
import { SlideIn } from '@/shared/motion';
import { ScrollSection } from '@/shared/ui';

export function MethodologySection() {
  const [selectedStep, setSelectedStep] = useState(0);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const activeStepData = METHODOLOGY_STEPS[selectedStep];

  return (
    <ScrollSection id="metodologia">
      <SlideIn direction="left">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#9A9AA3]">Metodología</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Cómo trabajamos, paso a paso
          </h2>
        </div>
      </SlideIn>

      <div
        ref={timelineRef}
        className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16"
      >
        {/* Left 7 columns: Airy numbered timeline */}
        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[15px] w-px bg-white/[0.08]"
          >
            <motion.div
              style={prefersReducedMotion ? { scaleY: 1 } : { scaleY: railScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-white via-[#3B82F6] to-white/60"
            />
          </div>

          <ol className="space-y-3">
            {METHODOLOGY_STEPS.map((step, idx) => {
              const isSelected = selectedStep === idx;
              return (
                <li key={step.number}>
                  <button
                    type="button"
                    onClick={() => setSelectedStep(idx)}
                    aria-current={isSelected ? 'step' : undefined}
                    className={`group relative flex w-full items-start gap-6 rounded-xl border px-5 py-6 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                      isSelected
                        ? 'border-white/[0.15] bg-[#0E0E12]'
                        : 'border-transparent bg-transparent hover:border-white/[0.07] hover:bg-white/[0.02]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-0.5 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border font-mono text-xs tabular-nums transition-colors duration-150 ${
                        isSelected
                          ? 'border-white bg-white font-semibold text-[#060607]'
                          : 'border-white/[0.18] bg-[#08080B] text-[#A1A1AA] group-hover:border-white/40 group-hover:text-white'
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                          {step.number} {step.title}
                        </h3>
                        <span className="font-mono text-xs text-[#8E8E98] tabular-nums whitespace-nowrap">
                          {step.duration}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {step.summary}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right 5 columns: Clean active stage card */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="rounded-xl border border-white/[0.1] bg-[#0B0B0E] p-8 sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepData.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between gap-4 text-xs text-[#8E8E98]">
                  <span className="font-mono tabular-nums">Paso {activeStepData.number}</span>
                  <span className="font-mono tabular-nums">{activeStepData.duration}</span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                  {activeStepData.title}
                </h3>

                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <h4 className="text-xs font-medium text-[#8E8E98]">Entregables</h4>
                  <ul className="mt-3 space-y-3">
                    {activeStepData.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-snug text-[#E4E4E7]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-px w-3 shrink-0 bg-[#3B82F6]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-5">
                  <h4 className="text-xs font-medium text-[#8E8E98]">Su participación</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#D4D4D8]">
                    {activeStepData.clientRole}
                  </p>
                </div>

                <div className="mt-9 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedStep((prev) =>
                        prev === 0 ? METHODOLOGY_STEPS.length - 1 : prev - 1
                      )
                    }
                    className="min-h-[40px] rounded-md border border-white/[0.12] px-4 py-2 text-xs font-medium text-[#D4D4D8] whitespace-nowrap transition-colors hover:border-white/[0.25] hover:text-white cursor-pointer"
                  >
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedStep((prev) => (prev + 1) % METHODOLOGY_STEPS.length)
                    }
                    className="min-h-[40px] rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#060607] whitespace-nowrap transition-colors hover:bg-[#E4E4E7] cursor-pointer"
                  >
                    Siguiente
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}
