import { MethodologySection } from '@/modules/methodology';
import { AboutSection } from '@/modules/about';
import { ContactSection } from '@/modules/contact';
import { ProjectsSection } from '@/modules/projects';
import { ServicesSection } from '@/modules/services';
import { AppShell } from '@/modules/shell';

export default function Home() {
  return (
    <AppShell>
      <ProjectsSection />
      <ServicesSection />
      <MethodologySection />
      <AboutSection />
      <ContactSection />
    </AppShell>
  );
}
