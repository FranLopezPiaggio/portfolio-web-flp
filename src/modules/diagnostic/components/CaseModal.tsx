'use client';

import { useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import type { ProjectReference } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { EASE_OUT_EXPO } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { buildCaseWhatsAppHref } from '@/modules/diagnostic/lib/whatsapp';
import { useModalFocus } from '@/modules/diagnostic/lib/useModalFocus';

interface CaseModalProps {
  project: ProjectReference;
  accent?: string;
  onClose: () => void;
}

export function CaseModal({ project, accent, onClose }: CaseModalProps) {
  const { locale, t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = `case-modal-${project.id}-title`;

  useModalFocus(panelRef, closeButtonRef, onClose);

  const blocks = [
    { label: t(DIAGNOSTIC_COPY.modalProblem), body: project.problem ? t(project.problem) : t(project.summary) },
    { label: t(DIAGNOSTIC_COPY.modalSolution), body: project.solution ? t(project.solution) : t(project.summary) },
    { label: t(DIAGNOSTIC_COPY.modalImpact), body: project.impact ? t(project.impact) : t(project.summary) },
  ];

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_OUT_EXPO }}
        className="relative flex h-[90svh] w-[95vw] flex-col overflow-y-auto rounded-xl border border-rule-strong bg-surface-chat text-ink lg:h-[80vh] lg:w-[80vw] lg:max-w-6xl lg:flex-row lg:overflow-hidden"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t(DIAGNOSTIC_COPY.modalClose)}
          className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-md border border-rule-strong bg-canvas/85 text-ink-2 transition-colors hover:bg-white/[0.08] hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex min-h-0 flex-col bg-canvas lg:h-full lg:w-[62%]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas lg:aspect-auto lg:min-h-0 lg:flex-1">
            {project.image ? (
              <motion.div layoutId={`case-image-${project.id}`} className="absolute inset-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 50vw"
                  className="object-cover object-top"
                />
              </motion.div>
            ) : (
              <div className="flex h-full items-center justify-center border-b border-rule p-8 lg:border-r">
                <p className="font-display text-2xl font-semibold tracking-tight text-ink-2 sm:text-3xl">
                  {project.title}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:h-full lg:w-[38%] lg:overflow-y-auto">
          <div>
            <p className="pr-12 font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
              {t(project.badge === 'prototype' ? DIAGNOSTIC_COPY.badgePrototype : DIAGNOSTIC_COPY.badgeReal)}
            </p>
            <h2 id={titleId} className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h2>

            <div className="mt-8 space-y-6">
              {blocks.map((block) => (
                <div key={block.label} className="border-t border-rule pt-5">
                  <h3 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                    {block.label}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{block.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-rule pt-6">
            <a
              href={buildCaseWhatsAppHref(locale, project.title)}
              target="_blank"
              rel="noopener noreferrer"
              style={accent ? { borderColor: accent } : undefined}
              className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${accent ? 'border' : ''}`}
            >
              <MessageCircle className="h-4 w-4" />
              {t(DIAGNOSTIC_COPY.whatsappCta)}
            </a>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {t(DIAGNOSTIC_COPY.viewSite)}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
