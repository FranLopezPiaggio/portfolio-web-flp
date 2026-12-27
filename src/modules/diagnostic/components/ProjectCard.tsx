'use client';

import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import type { ProjectReference } from '@/data/decisionTree';
import { useI18n } from '@/shared/i18n';
import { ProjectCard as SharedProjectCard } from '@/shared/ui';

interface ProjectCardProps {
  project: ProjectReference;
  onSelect: (project: ProjectReference) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { t } = useI18n();

  return (
    <SharedProjectCard
      layoutId={`case-image-${project.id}`}
      title={project.title}
      kicker={t(project.badge === 'prototype' ? DIAGNOSTIC_COPY.badgePrototype : DIAGNOSTIC_COPY.badgeReal)}
      description={t(project.summary)}
      ctaLabel={t(DIAGNOSTIC_COPY.viewCase)}
      image={
        project.image
          ? { src: project.image, alt: project.title, sizes: '(max-width: 768px) 95vw, 45vw', objectPosition: 'top' }
          : undefined
      }
      onOpen={() => onSelect(project)}
    />
  );
}
