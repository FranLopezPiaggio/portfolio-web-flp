'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/modules/projects/data/projects';
import { SlideIn } from '@/shared/motion';
import { ScrollSection } from '@/shared/ui';
import { ProjectCapturePlayer } from './ProjectCapturePlayer';

const CATEGORIES: ProjectCategory[] = ['Todos', 'Fintech', 'Logística', 'Comercio B2B'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeModalProject) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalProject(null);
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeModalProject]);

  return (
    <ScrollSection id="proyectos">
      <SlideIn direction="left">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#9A9AA3]">Proyectos</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Trabajo seleccionado
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filtrar proyectos por industria"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.09] bg-[#0C0C0F]/90 p-1 self-start lg:self-end"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isSelected
                    ? 'bg-white text-[#060607]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
      </SlideIn>

      <div className="mt-20 divide-y divide-white/[0.08] border-t border-white/[0.08]">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24"
              >
                {/* Visual frame */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ProjectCapturePlayer
                    project={project}
                    onExpand={() => setActiveModalProject(project)}
                  />
                </div>

                {/* Concise case explanation */}
                <div className={`flex flex-col lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8E98]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#D4D4D8]">
                    {project.summary}
                  </p>

                  <dl className="mt-8 space-y-5 border-t border-white/[0.08] pt-6">
                    <div>
                      <dt className="text-xs font-medium text-[#8E8E98]">Funcionalidad clave</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#D4D4D8]">
                        {project.keyFunctionality}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#8E8E98]">Problema resuelto</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#D4D4D8]">
                        {project.solvedProblem}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                    <span className="font-mono text-sm font-medium text-white tabular-nums">
                      {project.impactMetric}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#D4D4D8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>Ver detalle</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              ref={dialogRef}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-white/[0.12] bg-[#0B0B0E] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8E98]">
                    <span>{activeModalProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeModalProject.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{activeModalProject.year}</span>
                  </div>
                  <h3
                    id="modal-project-title"
                    className="mt-2 text-2xl font-semibold tracking-tight text-white"
                  >
                    {activeModalProject.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  aria-label="Cerrar detalle del proyecto"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.12] bg-white/[0.03] text-[#D4D4D8] transition-colors hover:bg-white/[0.1] hover:text-white cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <ProjectCapturePlayer project={activeModalProject} defaultMode="motion" />
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                <div>
                  <h4 className="text-xs font-medium text-[#8E8E98]">Resumen</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                    {activeModalProject.summary}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#8E8E98]">Funcionalidad clave</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                    {activeModalProject.keyFunctionality}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#8E8E98]">Problema resuelto</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                    {activeModalProject.solvedProblem}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs text-[#A1A1AA]">
                  {activeModalProject.stackSummary}
                </span>
                <span className="font-mono text-sm font-medium text-white tabular-nums">
                  {activeModalProject.impactMetric}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScrollSection>
  );
}
