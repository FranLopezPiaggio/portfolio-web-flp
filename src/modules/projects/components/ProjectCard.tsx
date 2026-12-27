'use client';

import type { FeaturedProject } from '@/modules/projects/data/featuredProjects';
import { ProjectCard as SharedProjectCard } from '@/shared/ui';

interface ProjectCardProps {
  project: FeaturedProject;
  wide: boolean;
  onOpen: (project: FeaturedProject, trigger: HTMLButtonElement) => void;
}

export function ProjectCard({ project, wide, onOpen }: ProjectCardProps) {
  return (
    <SharedProjectCard
      layoutId={`project-card-${project.id}`}
      title={project.title}
      kicker={project.type}
      description={wide ? project.valueSummary : undefined}
      ctaLabel="Ver caso"
      image={{
        src: project.image,
        alt: project.imageAlt,
        sizes: wide ? '(max-width: 768px) 100vw, 55vw' : '(max-width: 768px) 100vw, 45vw',
        objectPosition: 'center',
      }}
      wide={wide}
      onOpen={(trigger) => onOpen(project, trigger)}
    />
  );
}
