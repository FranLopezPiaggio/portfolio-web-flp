'use client';

import { useCallback, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  FEATURED_PROJECTS,
  type FeaturedProject,
} from '@/modules/projects/data/featuredProjects';
import { ProjectCard } from '@/modules/projects/components/ProjectCard';
import { ProjectModal } from '@/modules/projects/components/ProjectModal';

interface ProjectsGridProps {
  projects?: FeaturedProject[];
}

export function ProjectsGrid({ projects = FEATURED_PROJECTS }: ProjectsGridProps) {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);
  const openModal = useCallback(
    (project: FeaturedProject, trigger: HTMLButtonElement) => {
      triggerRef.current = trigger;
      setSelectedProject(project);
    },
    []
  );
  const hasOddCount = projects.length % 2 === 1;

  return (
    <div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            wide={hasOddCount && index === projects.length - 1}
            onOpen={openModal}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={closeModal}
            returnFocusTo={triggerRef}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
