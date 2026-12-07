'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import type { ProjectItem } from '@/modules/projects/data/projects';

interface ProjectDialogProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const titleId = `project-dialog-${project.id}-title`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      const focusables = dialog.querySelectorAll<HTMLElement>(
        'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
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
      if (dialog.open) dialog.close();
      previouslyFocused?.focus();
    };
  }, []);

  return (
    <motion.dialog
      ref={dialogRef}
      aria-modal="true"
      aria-labelledby={titleId}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="project-dialog fixed inset-0 m-auto h-[80svh] max-h-none w-[calc(100vw-2rem)] max-w-none overflow-y-auto rounded-xl border border-rule-strong bg-surface p-0 text-ink sm:h-[80vh] sm:w-[80vw]"
    >
      <div className="min-h-full">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rule bg-surface p-6 sm:p-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-ink-4">
              {project.category} · {project.client} · {project.year}
            </p>
            <h3 id={titleId} className="mt-2 text-2xl font-semibold tracking-tight text-ink">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-rule-strong bg-white/[0.03] text-ink-2 transition-colors hover:bg-white/[0.08] hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full border-b border-rule bg-canvas">
          <Image
            src={project.image}
            alt={`Interfaz del proyecto ${project.title}`}
            fill
            sizes="(max-width: 640px) calc(100vw - 2rem), 80vw"
            className={`object-cover object-center ${project.imageCropClass ?? ''}`}
          />
          <span className="absolute top-4 left-4 rounded border border-rule-strong bg-canvas/80 px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-ink-3 uppercase backdrop-blur-sm">
            Caso demostrativo
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h4 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                Resumen
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">{project.summary}</p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                Funcionalidad clave
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">
                {project.keyFunctionality}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                Problema resuelto
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">{project.solvedProblem}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs text-ink-4">{project.stackSummary}</span>
            <span className="font-mono text-sm font-medium tabular-nums text-ink-2">
              {project.impactMetric}
              <span className="ml-2 font-mono text-[10px] tracking-[0.14em] text-ink-4 uppercase">
                demo
              </span>
            </span>
          </div>
        </div>
      </div>
    </motion.dialog>
  );
}
