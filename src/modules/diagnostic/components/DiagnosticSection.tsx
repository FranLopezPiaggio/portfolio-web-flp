'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import { PAIN_BRANCHES, type PainBranchId, type ProjectReference } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { ScrollSection } from '@/shared/ui';
import { DiagnosticControls } from '@/modules/diagnostic/components/DiagnosticControls';
import { ProjectCard } from '@/modules/diagnostic/components/ProjectCard';
import { CaseModal } from '@/modules/diagnostic/components/CaseModal';
import { InquiryModal } from '@/modules/diagnostic/components/InquiryModal';
import { SampleBand } from '@/modules/diagnostic/components/SampleBand';
import { buildDiagnosticWhatsAppHref } from '@/modules/diagnostic/lib/whatsapp';

export function DiagnosticSection() {
  const { locale, t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const [branchId, setBranchId] = useState<PainBranchId>('vender');
  const [subOptionId, setSubOptionId] = useState(PAIN_BRANCHES[0].subOptions[0].id);
  const [selectedCase, setSelectedCase] = useState<ProjectReference | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const branch = PAIN_BRANCHES.find((item) => item.id === branchId) ?? PAIN_BRANCHES[0];
  const subOption =
    branch.subOptions.find((item) => item.id === subOptionId) ?? branch.subOptions[0];
  const contextText = `${branch.label[locale]} > ${subOption.label[locale]}`;

  const handleSelectBranch = (id: PainBranchId) => {
    if (id === 'custom') {
      setInquiryOpen(true);
      return;
    }
    setBranchId(id);
    const next = PAIN_BRANCHES.find((item) => item.id === id);
    if (next) setSubOptionId(next.subOptions[0].id);
  };

  const closeCase = useCallback(() => setSelectedCase(null), []);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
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

      <div id="diagnostico-paso-1" className="scroll-mt-28">
        <DiagnosticControls
          branch={branch}
          subOption={subOption}
          onSelectBranch={handleSelectBranch}
          onSelectSubOption={setSubOptionId}
        />
      </div>

      <div className="mt-14 border-t border-rule pt-10">
        <nav aria-label={t(DIAGNOSTIC_COPY.stepOne)} className="flex flex-wrap items-center gap-2 text-sm">
          <button
            type="button"
            onClick={() => jumpTo('diagnostico-paso-1')}
            className="inline-flex min-h-[44px] items-center text-ink transition-colors hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {t(branch.label)}
          </button>
          <span aria-hidden="true" className="text-ink-4">
            →
          </span>
          <button
            type="button"
            onClick={() => jumpTo('diagnostico-paso-2')}
            className="inline-flex min-h-[44px] items-center text-ink-2 transition-colors hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {t(subOption.label)}
          </button>
        </nav>

        <div id="diagnostico-paso-2" className="scroll-mt-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${branch.id}-${subOption.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              className="mt-8"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {t(branch.serviceTitle)}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-3">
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

                <div className="flex flex-col justify-end gap-4 lg:col-span-5">
                  <a
                    href={buildDiagnosticWhatsAppHref(locale, branch, subOption)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t(DIAGNOSTIC_COPY.whatsappCta)}
                  </a>
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-rule-strong px-5 py-3 text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>{t(DIAGNOSTIC_COPY.inquiryCta)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-14">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {branch.projects.map((project) => (
                    <ProjectCard key={project.id} project={project} onSelect={setSelectedCase} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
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
