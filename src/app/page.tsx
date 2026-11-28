import { AboutSection } from '@/modules/about';
import { ContactSection } from '@/modules/contact';
import { MethodologySection } from '@/modules/methodology';
import { ProjectsSection } from '@/modules/projects';
import { ServicesSection } from '@/modules/services';
import { AppShell } from '@/modules/shell';

export default function Home() {
  return (
    <AppShell>
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <MethodologySection />
      <ContactSection />
    </AppShell>
  );
}
