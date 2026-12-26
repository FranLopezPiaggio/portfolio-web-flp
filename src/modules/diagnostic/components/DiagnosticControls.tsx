'use client';

import { motion } from 'motion/react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import { PAIN_BRANCHES, type PainBranch, type PainBranchId } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { SPRING_SNAPPY } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

interface DiagnosticControlsProps {
  branch: PainBranch | null;
  onSelectBranch: (id: PainBranchId) => void;
  onSelectSubOption: (id: string) => void;
}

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
        <div className="flex flex-wrap gap-3">
          {PAIN_BRANCHES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectBranch(item.id)}
              style={{ borderColor: item.accent }}
              className="inline-flex min-h-[52px] items-baseline gap-2 rounded-xl border bg-transparent px-4 py-2 text-left transition-colors hover:bg-surface-chat cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="text-xs text-ink-4">{t(item.shortTag)}</span>
              <motion.span
                layoutId={`wizard-branch-${item.id}`}
                transition={labelTransition}
                className="text-sm text-ink-2"
              >
                {t(item.label)}
              </motion.span>
            </button>
          ))}
        </div>

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => onSelectBranch('custom')}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-rule px-4 text-sm text-ink-3 transition-colors hover:border-rule-strong hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
      <div className="mt-4 flex flex-col gap-2">
        {branch.subOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelectSubOption(option.id)}
            style={{ borderColor: branch.accent }}
            className="flex min-h-[56px] w-full items-center rounded-xl border bg-transparent px-4 py-3 text-left transition-colors hover:bg-surface-chat cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <motion.span
              layoutId={`wizard-sub-${option.id}`}
              transition={labelTransition}
              className="text-sm leading-snug text-ink-2"
            >
              {t(option.label)}
            </motion.span>
          </button>
        ))}
      </div>
    </div>
  );
}
