'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/modules/projects/data/projects';
import { ProjectDialog } from '@/modules/projects/components/ProjectDialog';
import { ScrollSection } from '@/shared/ui';

const CATEGORIES: ProjectCategory[] = ['Todos', 'Fintech', 'Logística', 'Comercio B2B', 'Salud'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const closeProject = useCallback(() => setActiveModalProject(null), []);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <ScrollSection id="proyectos">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Trabajo seleccionado
        </h2>

        <div
          role="group"
          aria-label="Filtrar proyectos por industria"
          className="flex flex-wrap items-center gap-1 self-start border-b border-rule pb-1 lg:self-end"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isSelected ? 'bg-white text-canvas' : 'text-ink-3 hover:text-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-16 divide-y divide-rule border-t border-rule">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="group py-12 sm:py-16"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-rule bg-surface sm:aspect-[16/9]">
                <Image
                  src={project.image}
                  alt={`Interfaz del proyecto ${project.title} desarrollado para ${project.client}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  priority={index === 0}
                  className={`object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                    project.imageCropClass ?? ''
                  }`}
                />
                <span className="absolute top-4 left-4 rounded border border-rule-strong bg-canvas/80 px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-ink-3 uppercase backdrop-blur-sm">
                  Caso demostrativo
                </span>
              </div>

              <div className="mt-7 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] tracking-[0.12em] text-ink-4">
                    {String(index + 1).padStart(2, '0')} · {project.category} · {project.client} ·{' '}
                    {project.year}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-2">
                    {project.summary}
                  </p>
                </div>

                <dl className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:border-l lg:border-rule lg:pl-8">
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                      Funcionalidad clave
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-3">
                      {project.keyFunctionality}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                      Problema resuelto
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-3">
                      {project.solvedProblem}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                      Stack
                    </dt>
                    <dd className="mt-2 font-mono text-xs leading-relaxed text-ink-3">
                      {project.stackSummary}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                <span className="font-mono text-sm tabular-nums text-ink-2">
                  {project.impactMetric}
                  <span className="ml-2 font-mono text-[10px] tracking-[0.14em] text-ink-4 uppercase">
                    demo
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setActiveModalProject(project)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink-2 whitespace-nowrap transition-colors duration-150 hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <span>Ver detalle</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {activeModalProject && (
          <ProjectDialog
            key={activeModalProject.id}
            project={activeModalProject}
            onClose={closeProject}
          />
        )}
      </AnimatePresence>
    </ScrollSection>
  );
}
