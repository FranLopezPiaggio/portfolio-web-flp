import { MethodologySection } from '@/modules/methodology';
import { AboutSection } from '@/modules/about';
import { ContactSection } from '@/modules/contact';
import { DiagnosticSection } from '@/modules/diagnostic';
import { ServicesSection } from '@/modules/services';
import { AppShell } from '@/modules/shell';

export default function Home() {
  return (
    <AppShell>
      <AboutSection />
      <DiagnosticSection />
      <ServicesSection />
      <MethodologySection />
      <ContactSection />
    </AppShell>
  );
}
