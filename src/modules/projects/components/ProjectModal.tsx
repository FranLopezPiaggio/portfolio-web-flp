'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import type {
  FeaturedProject,
  ProjectScreenshot,
} from '@/modules/projects/data/featuredProjects';
import { WHATSAPP_HREF } from '@/modules/contact/data/channels';
import { EASE_OUT_EXPO } from '@/shared/motion/physics';

interface ProjectModalProps {
  project: FeaturedProject;
  onClose: () => void;
  returnFocusTo?: RefObject<HTMLButtonElement | null>;
}

const FALLBACK_SHOT: ProjectScreenshot = {
  src: '',
  alt: '',
  label: 'Home',
  device: 'desktop',
};

export function ProjectModal({ project, onClose, returnFocusTo }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shots: ProjectScreenshot[] = project.screenshots.length
    ? project.screenshots
    : [{ ...FALLBACK_SHOT, src: project.image, alt: project.imageAlt }];
  const activeShot = shots[Math.min(activeIndex, shots.length - 1)];
  const titleId = `project-modal-${project.id}-title`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const triggerToRestore = returnFocusTo?.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusables = panel.querySelectorAll<HTMLElement>(
        'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!panel.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerToRestore?.focus();
    };
  }, [onClose, returnFocusTo]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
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
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        className="relative flex h-[90svh] w-[95vw] flex-col overflow-y-auto rounded-xl border border-rule-strong bg-surface text-ink lg:h-[80vh] lg:w-[80vw] lg:max-w-6xl lg:flex-row lg:overflow-hidden"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del proyecto"
          className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-md border border-rule-strong bg-canvas/85 text-ink-2 transition-colors cursor-pointer hover:bg-white/[0.08] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex min-h-0 flex-col bg-canvas lg:h-full lg:w-[62%]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas lg:aspect-auto lg:min-h-0 lg:flex-1">
            <motion.div
              layoutId={`project-card-${project.id}`}
              className="absolute inset-0"
            >
              <Image
                key={activeShot.src}
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 50vw"
                className={`${
                  activeShot.device === 'mobile' ? 'object-contain' : 'object-cover'
                } object-top`}
              />
            </motion.div>
            <span className="pointer-events-none absolute bottom-4 left-4 rounded border border-rule-strong bg-canvas/85 px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-ink-3 uppercase">
              {activeShot.label}
            </span>
          </div>

          {shots.length > 1 && (
            <div className="flex gap-2 overflow-x-auto border-t border-rule bg-surface p-3">
              {shots.map((shot, index) => {
                const isActive = shot.src === activeShot.src && shot.label === activeShot.label;
                return (
                  <button
                    key={`${shot.src}-${shot.label}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Ver captura ${shot.label}`}
                    aria-pressed={isActive}
                    className={`relative h-14 w-24 shrink-0 overflow-hidden rounded border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive ? 'border-accent' : 'border-rule hover:border-rule-strong'
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-10 p-6 sm:p-8 lg:h-full lg:w-[38%] lg:overflow-y-auto">
          <div>
            <p className="pr-12 font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
              {project.type}
            </p>
            <h2
              id={titleId}
              className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              {project.title}
            </h2>

            <div className="mt-8 border-t border-rule pt-6">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                Problema resuelto
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                {project.problemSolved}
              </p>
            </div>

            <div className="mt-8 border-t border-rule pt-6">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                Qué se logró
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                {project.valueSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-rule pt-6">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <MessageCircle className="h-4 w-4" />
              Quiero un proyecto así
            </a>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Ver sitio
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.blogSlug && (
                <Link
                  href={`/blog/${project.blogSlug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Leer caso técnico
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
