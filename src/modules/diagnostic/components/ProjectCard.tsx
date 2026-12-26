'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import type { ProjectReference } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { SPRING_SNAPPY } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';

interface ProjectCardProps {
  project: ProjectReference;
  accent?: string;
  onSelect: (project: ProjectReference) => void;
}

export function ProjectCard({ project, accent, onSelect }: ProjectCardProps) {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      style={accent ? ({ '--branch-accent': accent } as CSSProperties) : undefined}
      className={`group flex flex-col text-left rounded-lg border border-rule bg-surface/70 overflow-hidden transition-colors hover:border-rule-strong active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${accent ? 'hover:border-[var(--branch-accent)]' : ''}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas">
        {project.image ? (
          <motion.div
            layoutId={`case-image-${project.id}`}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            transition={SPRING_SNAPPY}
            className="absolute inset-0"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 95vw, 45vw"
              className="object-cover object-top"
            />
          </motion.div>
        ) : (
          <div className="flex h-full items-center justify-center border-b border-rule p-6 lg:border-b-0">
            <p className="font-display text-xl font-semibold tracking-tight text-ink-2 sm:text-2xl">
              {project.title}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-4 transition-colors group-hover:text-ink" />
        </div>
        <p className="text-sm leading-relaxed text-ink-3">{t(project.summary)}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-ink-4">
          <span>{t(project.badge === 'prototype' ? DIAGNOSTIC_COPY.badgePrototype : DIAGNOSTIC_COPY.badgeReal)}</span>
          <span>{t(DIAGNOSTIC_COPY.viewCase)}</span>
        </div>
      </div>
    </button>
  );
}
