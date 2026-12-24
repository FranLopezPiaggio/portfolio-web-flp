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
        <div className="flex flex-wrap gap-x-8 border-b border-rule">
          {PAIN_BRANCHES.map((item) => {
            const active = item.id === branch.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectBranch(item.id)}
                aria-pressed={active}
                className="relative inline-flex min-h-[52px] items-baseline gap-2 whitespace-nowrap text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="text-xs text-ink-4">{t(item.shortTag)}</span>
                <span className={`text-sm ${active ? 'font-medium text-ink' : 'text-ink-3'}`}>
                  {t(item.label)}
                </span>
                {active && (
                  <motion.span
                    layoutId="pain-branch-indicator"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute right-0 -bottom-px left-0 h-px bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex justify-end">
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
        <div className="mt-4 divide-y divide-rule border-y border-rule">
          {branch.subOptions.map((option) => {
            const active = option.id === subOption?.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectSubOption(option.id)}
                aria-pressed={active}
                className="relative flex min-h-[56px] w-full items-center px-2 py-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {active && (
                  <motion.span
                    layoutId="sub-option-indicator"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-px bg-accent"
                  />
                )}
                <span className={`text-sm leading-snug ${active ? 'font-medium text-ink' : 'text-ink-3'}`}>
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
