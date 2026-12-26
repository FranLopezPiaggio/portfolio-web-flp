'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import { PAIN_BRANCHES, type PainBranchId, type ProjectReference } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { EASE_OUT_EXPO } from '@/shared/motion/physics';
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

  const panelMotion = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 },
    transition: { duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_OUT_EXPO },
  };

  return (
    <ScrollSection id="diagnostico" rhythm="tight" divider={false}>
      <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t(DIAGNOSTIC_COPY.title)}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-3">
            {t(DIAGNOSTIC_COPY.description)}
          </p>
        </div>

        <Link
          href="/portfolio"
          className="inline-flex min-h-[44px] items-center gap-2 self-start border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:self-auto"
        >
          {t(DIAGNOSTIC_COPY.allCases)}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div id="diagnostico-paso-1" className="relative scroll-mt-28">
        {branch && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <WizardChips
              branch={branch}
              subOption={subOption}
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

        <AnimatePresence mode="popLayout" initial={false}>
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
            <motion.div
              key={`step-result-${branch.id}-${subOption.id}`}
              {...panelMotion}
              className="mt-10 rounded-2xl border border-rule bg-surface-chat p-6 sm:p-10"
            >
              <div className="max-w-2xl">
                <h3 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {t(branch.serviceTitle)}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink-3">
                  {t(branch.serviceBody)}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {branch.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-snug text-ink-2">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-accent" />
                      <span>{t(outcome)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 border-t border-rule pt-8">
                <h4 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {t(DIAGNOSTIC_COPY.closingTitle)}
                </h4>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildDiagnosticWhatsAppHref(locale, branch, subOption)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ borderColor: branch.accent }}
                    className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-md border bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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

              <div className="mt-10">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {branch.projects.map((project) => (
                    <ProjectCard key={project.id} project={project} accent={branch.accent} onSelect={setSelectedCase} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <SampleBand />

      <AnimatePresence>
        {selectedCase && <CaseModal project={selectedCase} accent={branch?.accent} onClose={closeCase} />}
      </AnimatePresence>
      <AnimatePresence>
        {inquiryOpen && <InquiryModal context={contextText} accent={branch?.accent} onClose={closeInquiry} />}
      </AnimatePresence>
    </ScrollSection>
  );
}
