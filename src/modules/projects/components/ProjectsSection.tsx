import { ProjectBrowser } from '@/modules/projects/components/ProjectBrowser';
import { ScrollSection } from '@/shared/ui';

export function ProjectsSection() {
  return (
    <ScrollSection id="proyectos">
      <ProjectBrowser title="Trabajo seleccionado" showAllHref="/portfolio" />
    </ScrollSection>
  );
}
