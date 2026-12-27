'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { DIAGNOSTIC_COPY, PROGRESS_STEPS } from '@/data/i18n/diagnostic';
import {
  BRANCH_TOKENS,
  PAIN_BRANCHES,
  type PainBranchId,
  type ProjectReference,
} from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { DUR, EASE_OUT_EXPO } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { ScrollSection } from '@/shared/ui';
import { DiagnosticControls } from '@/modules/diagnostic/components/DiagnosticControls';
import { WizardChips } from '@/modules/diagnostic/components/WizardChips';
import { ProjectCard } from '@/modules/diagnostic/components/ProjectCard';
import { CaseModal } from '@/modules/diagnostic/components/CaseModal';
import { InquiryModal } from '@/modules/diagnostic/components/InquiryModal';
import { SampleBand } from '@/modules/diagnostic/components/SampleBand';
import { buildDiagnosticWhatsAppHref } from '@/modules/diagnostic/lib/whatsapp';

export function DiagnosticSection() {
  const { locale, t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const [branchId, setBranchId] = useState<PainBranchId | null>(null);
  const [subOptionId, setSubOptionId] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<ProjectReference | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const branch = PAIN_BRANCHES.find((item) => item.id === branchId) ?? null;
  const subOption =
    branch?.subOptions.find((item) => item.id === subOptionId) ?? null;
  const contextText =
    branch && subOption ? `${branch.label[locale]} > ${subOption.label[locale]}` : '';

  const handleSelectBranch = (id: PainBranchId) => {
    if (id === 'custom') {
      setInquiryOpen(true);
      return;
    }
    setBranchId(id);
    setSubOptionId(null);
  };
  const handleUndoBranch = () => {
    setBranchId(null);
    setSubOptionId(null);
  };
  const handleUndoSubOption = () => setSubOptionId(null);
  const handleBack = () => {
    if (subOption) setSubOptionId(null);
    else setBranchId(null);
  };

  const closeCase = useCallback(() => setSelectedCase(null), []);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  const step = !branch ? 0 : !subOption ? 1 : 2;
  const branchTone = branch ? BRANCH_TOKENS[branch.id] : null;

  const panelMotion = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 },
    transition: { duration: prefersReducedMotion ? 0 : DUR.base, ease: EASE_OUT_EXPO },
  };

  return (
    <ScrollSection id="diagnostico" rhythm="tight" divider={false}>
      <div className="mb-10 flex max-w-3xl flex-col gap-6">
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t(DIAGNOSTIC_COPY.title)}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-3">
            {t(DIAGNOSTIC_COPY.description)}
          </p>
        </div>

        <ol
          aria-label={t(DIAGNOSTIC_COPY.stepOne)}
          className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          {PROGRESS_STEPS.map((label, index) => (
            <li
              key={label.es}
              aria-current={index === step ? 'step' : undefined}
              className={`flex items-center gap-2 ${
                index === step ? 'text-ink' : index < step ? 'text-ink-3' : 'text-ink-4'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  index === step ? 'bg-accent' : index < step ? 'bg-ink-3' : 'bg-rule-strong'
                }`}
              />
              {`0${index + 1} ${t(label)}`}
            </li>
          ))}
        </ol>

        <Link
          href="/portfolio"
          className="inline-flex min-h-[44px] w-fit items-center gap-2 self-start border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {t(DIAGNOSTIC_COPY.allCases)}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div id="diagnostico-paso-1" className="relative scroll-mt-28">
        {branch && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <WizardChips
              branch={branch}
              subOption={subOption}
              branchTone={branchTone ?? ''}
              onUndoBranch={handleUndoBranch}
              onUndoSubOption={handleUndoSubOption}
            />
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              {t(DIAGNOSTIC_COPY.backLabel)}
            </button>
          </div>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {!branch && (
            <motion.div key="step-branch" {...panelMotion} className="mt-2">
              <DiagnosticControls
                branch={null}
                onSelectBranch={handleSelectBranch}
                onSelectSubOption={setSubOptionId}
              />
            </motion.div>
          )}

          {branch && !subOption && (
            <motion.div key={`step-sub-${branch.id}`} {...panelMotion} className="mt-10">
              <DiagnosticControls
                branch={branch}
                onSelectBranch={handleSelectBranch}
                onSelectSubOption={setSubOptionId}
              />
            </motion.div>
          )}

          {branch && subOption && (
            <motion.article
              key={`step-result-${branch.id}-${subOption.id}`}
              {...panelMotion}
              className="relative mt-10 overflow-hidden rounded-2xl border border-rule bg-surface-chat poster-highlight"
            >
              <span
                aria-hidden="true"
                style={{ background: branchTone ?? undefined }}
                className="absolute inset-y-0 left-0 w-[2px]"
              />
              <div aria-hidden="true" className="texture-grain pointer-events-none absolute inset-0" />
              <div aria-hidden="true" className="texture-dots pointer-events-none absolute inset-x-0 top-0 h-36 opacity-70" />

              <div className="relative p-6 sm:p-10">
                <header
                  style={
                    branchTone
                      ? { backgroundColor: `color-mix(in oklab, ${branchTone} 8%, transparent)` }
                      : undefined
                  }
                  className="-mx-6 -mt-6 mb-8 border-b border-rule px-6 py-6 sm:-mx-10 sm:-mt-10 sm:px-10"
                >
                  <p
                    style={{ color: branchTone ?? undefined }}
                    className="font-mono text-[11px] uppercase tracking-[0.14em]"
                  >
                    {t(branch.shortTag)}
                  </p>
                  <h3 className="mt-2 max-w-3xl text-[clamp(1.6rem,3vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                    {t(branch.serviceTitle)}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-3">
                    {t(branch.serviceBody)}
                  </p>
                </header>

                <ul className="max-w-2xl space-y-2.5">
                  {branch.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-snug text-ink-2">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-accent" />
                      <span>{t(outcome)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {branch.projects.map((project) => (
                      <div key={project.id} className="poster-stack poster-tilt rounded-lg">
                        <ProjectCard project={project} onSelect={setSelectedCase} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-10 rounded-xl border border-rule-strong bg-surface-2 p-6 poster-highlight sm:p-8">
                  <div aria-hidden="true" className="texture-dots pointer-events-none absolute inset-0 opacity-60" />
                  <div className="relative">
                    <h4 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {t(DIAGNOSTIC_COPY.closingTitle)}
                    </h4>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={buildDiagnosticWhatsAppHref(locale, branch, subOption)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {t(DIAGNOSTIC_COPY.whatsappCta)}
                      </a>
                      <button
                        type="button"
                        onClick={() => setInquiryOpen(true)}
                        className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-md border border-rule-strong px-5 py-3 text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <span>{t(DIAGNOSTIC_COPY.inquiryCta)}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      <SampleBand />

      <AnimatePresence>
        {selectedCase && <CaseModal project={selectedCase} onClose={closeCase} />}
      </AnimatePresence>
      <AnimatePresence>
        {inquiryOpen && <InquiryModal context={contextText} onClose={closeInquiry} />}
      </AnimatePresence>
    </ScrollSection>
  );
}
