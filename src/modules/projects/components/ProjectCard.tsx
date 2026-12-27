'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { FeaturedProject } from '@/modules/projects/data/featuredProjects';
import { SPRING_SNAPPY } from '@/shared/motion/physics';

interface ProjectCardProps {
  project: FeaturedProject;
  wide: boolean;
  onOpen: (project: FeaturedProject, trigger: HTMLButtonElement) => void;
}

export function ProjectCard({ project, wide, onOpen }: ProjectCardProps) {
  return (
    <motion.article
      initial="rest"
      animate="rest"
      whileHover="hover"
      className={wide ? 'md:col-span-2' : ''}
    >
      <button
        type="button"
        onClick={(event) => onOpen(project, event.currentTarget)}
        className={`group w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
          wide ? 'grid gap-6 md:grid-cols-2 md:items-center' : 'block'
        }`}
      >
        <motion.div
          layoutId={`project-card-${project.id}`}
          transition={{ layout: SPRING_SNAPPY }}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-rule bg-surface"
        >
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.03 } }}
            transition={SPRING_SNAPPY}
            className="absolute inset-0"
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes={
                wide
                  ? '(max-width: 768px) 100vw, 55vw'
                  : '(max-width: 768px) 100vw, 45vw'
              }
              loading="lazy"
              className="object-cover object-center"
            />
          </motion.div>

        </motion.div>

        <div className={wide ? 'flex flex-col gap-3' : 'mt-5 flex flex-col gap-3'}>
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-ink-4">
                {project.type}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-white sm:text-3xl">
                {project.title}
              </h3>
            </div>
            <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule text-ink-3 transition-colors group-hover:border-rule-strong group-hover:text-ink">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          {wide && (
            <p className="max-w-md text-[15px] leading-relaxed text-ink-3">
              {project.valueSummary}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-1.5 text-xs text-ink-4 transition-colors group-hover:text-ink">
            Ver caso
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}
