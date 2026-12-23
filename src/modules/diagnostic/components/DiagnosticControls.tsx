'use client';

import { motion } from 'motion/react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import { PAIN_BRANCHES, type PainBranch, type PainBranchId, type SubOption } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { SPRING_SNAPPY } from '@/shared/motion/physics';

interface DiagnosticControlsProps {
  branch: PainBranch;
  subOption: SubOption | null;
  onSelectBranch: (id: PainBranchId) => void;
  onSelectSubOption: (id: string) => void;
}

export function DiagnosticControls({
  branch,
  subOption,
  onSelectBranch,
  onSelectSubOption,
}: DiagnosticControlsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-10">
      <div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PAIN_BRANCHES.map((item) => {
            const active = item.id === branch.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectBranch(item.id)}
                aria-pressed={active}
                className="relative flex min-h-[56px] flex-col justify-between gap-2 rounded-md border border-rule bg-surface/50 px-4 py-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {active && (
                  <motion.span
                    layoutId="pain-branch-indicator"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md border border-rule-strong bg-white/[0.08]"
                  />
                )}
                <span className="relative font-mono text-[10px] tracking-[0.14em] text-ink-4 uppercase">
                  {t(item.shortTag)}
                </span>
                <span className={`relative text-sm font-medium ${active ? 'text-ink' : 'text-ink-3'}`}>
                  {t(item.label)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => onSelectBranch('custom')}
            className="inline-flex min-h-[44px] items-center border-b border-rule-strong text-sm text-ink-3 transition-colors hover:border-white hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {t(DIAGNOSTIC_COPY.customLabel)}
          </button>
        </div>
      </div>

      <div>
        <p className="text-sm text-ink-3">{t(DIAGNOSTIC_COPY.chooseSubOption)}</p>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {branch.subOptions.map((option) => {
            const active = option.id === subOption?.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectSubOption(option.id)}
                aria-pressed={active}
                className="relative flex min-h-[64px] items-center rounded-md border border-rule bg-surface/40 px-4 py-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {active && (
                  <motion.span
                    layoutId="sub-option-indicator"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md border border-rule-strong bg-white/[0.08]"
                  />
                )}
                <span className={`relative text-sm leading-snug ${active ? 'text-ink font-medium' : 'text-ink-3'}`}>
                  {t(option.label)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
