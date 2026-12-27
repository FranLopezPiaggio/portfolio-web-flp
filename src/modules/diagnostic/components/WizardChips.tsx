'use client';

import { AnimatePresence, motion, type Transition } from 'motion/react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import type { PainBranch, SubOption } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { SPRING_SNAPPY } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

interface WizardChipsProps {
  branch: PainBranch;
  subOption: SubOption | null;
  branchTone: string;
  onUndoBranch: () => void;
  onUndoSubOption: () => void;
}

interface ChipProps {
  layoutId: string;
  label: string;
  tone: string;
  onClick: () => void;
  transition: Transition;
}

function Chip({ layoutId, label, tone, onClick, transition }: ChipProps) {
  const { t } = useI18n();
  const tooltip = t(DIAGNOSTIC_COPY.goBack);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      layoutId={layoutId}
      transition={transition}
      exit={{ opacity: 0 }}
      style={{ borderLeftColor: tone }}
      aria-label={`${label}. ${tooltip}`}
      className="group relative inline-flex max-w-[420px] min-h-[44px] items-center rounded-md border-y border-r border-rule-strong border-l-2 bg-surface-chat px-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="truncate text-sm font-medium text-ink">{label}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-ink px-2 py-1 text-[11px] text-canvas opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {tooltip}
      </span>
    </motion.button>
  );
}

export function WizardChips({ branch, subOption, branchTone, onUndoBranch, onUndoSubOption }: WizardChipsProps) {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const chipTransition = prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY;

  return (
    <nav aria-label={t(DIAGNOSTIC_COPY.chosenPath)} className="flex flex-wrap items-center gap-2">
      <Chip
        key={`chip-branch-${branch.id}`}
        layoutId={`wizard-branch-${branch.id}`}
        label={t(branch.label)}
        tone={branchTone}
        onClick={onUndoBranch}
        transition={chipTransition}
      />
      <AnimatePresence initial={false}>
        {subOption && (
          <Chip
            key={`chip-sub-${subOption.id}`}
            layoutId={`wizard-sub-${subOption.id}`}
            label={t(subOption.label)}
            tone={branchTone}
            onClick={onUndoSubOption}
            transition={chipTransition}
          />
        )}
      </AnimatePresence>
    </nav>
  );
}
