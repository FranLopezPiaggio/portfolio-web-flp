'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import { PAIN_BRANCHES, type PainBranch, type PainBranchId } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { DUR, EASE_OUT_EXPO, SPRING_SNAPPY } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

interface DiagnosticControlsProps {
  branch: PainBranch | null;
  onSelectBranch: (id: PainBranchId) => void;
  onSelectSubOption: (id: string) => void;
}

const optionBase =
  'group relative flex items-baseline gap-4 rounded-lg border border-rule bg-surface/70 px-5 py-5 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-rule-strong hover:bg-surface-chat cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent poster-highlight';

export function DiagnosticControls({
  branch,
  onSelectBranch,
  onSelectSubOption,
}: DiagnosticControlsProps) {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const labelTransition = prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY;

  if (!branch) {
    return (
      <div>
        <div className="flex flex-wrap items-center justify-center gap-4 py-6">
          {PAIN_BRANCHES.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectBranch(item.id)}
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 4 + index * 0.35,
                      repeat: Infinity,
                      ease: EASE_OUT_EXPO,
                      delay: index * 0.2,
                    }
              }
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: 0 }}
              className={`inline-flex min-h-[52px] items-baseline gap-3 rounded-full border border-rule bg-surface/70 px-6 py-3 text-left transition-[border-color,background-color] duration-200 hover:border-rule-strong hover:bg-surface-chat cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent poster-highlight`}
            >
              <span aria-hidden="true" className="font-mono text-xs tabular-nums text-ink-4">
                0{index + 1}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-4">
                {t(item.shortTag)}
              </span>
              <motion.span
                layoutId={`wizard-branch-${item.id}`}
                transition={labelTransition}
                className="text-[clamp(1.05rem,1.8vw,1.35rem)] font-semibold tracking-tight text-ink"
              >
                {t(item.label)}
              </motion.span>
            </motion.button>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => onSelectBranch('custom')}
            className="inline-flex min-h-[44px] items-center rounded-md border border-rule px-4 text-sm text-ink-3 transition-colors hover:border-rule-strong hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t(DIAGNOSTIC_COPY.customLabel)}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-ink-3">{t(DIAGNOSTIC_COPY.chooseSubOption)}</p>
      <div className="mt-4 flex flex-col gap-3">
        {branch.subOptions.map((option, index) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelectSubOption(option.id)}
            className={`${optionBase} w-full py-4`}
          >
            <span aria-hidden="true" className="font-mono text-xs tabular-nums text-ink-4">
              0{index + 1}
            </span>
            <motion.span
              layoutId={`wizard-sub-${option.id}`}
              transition={labelTransition}
              className="min-w-0 flex-1 text-[clamp(0.95rem,1.4vw,1.1rem)] leading-snug text-ink-2"
            >
              {t(option.label)}
            </motion.span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 self-center text-ink-4 opacity-0 transition-opacity group-hover:opacity-100"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
