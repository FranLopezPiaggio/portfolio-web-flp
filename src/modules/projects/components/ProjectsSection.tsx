import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProjectsGrid } from '@/modules/projects/components/ProjectsGrid';
import { ScrollSection } from '@/shared/ui';

export function ProjectsSection() {
  return (
    <ScrollSection id="proyectos">
      <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
            Trabajo seleccionado
          </p>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Sistemas en producción que resuelven operación real
          </h2>
        </div>

        <Link
          href="/portfolio"
          className="inline-flex min-h-[44px] items-center gap-2 self-start border-b border-rule-strong text-sm font-medium text-ink-2 transition-colors hover:border-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:self-auto"
        >
          Ver todo el trabajo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <ProjectsGrid />
    </ScrollSection>
  );
}
