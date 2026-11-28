'use client';

import { AboutSection } from '@/modules/about';
import { ServicesSection } from '@/modules/services';
import { Footer, Navbar, NAV_ITEMS, SectionIndicator } from '@/modules/navigation';
import { Hero } from '@/modules/hero';
import { MethodologySection } from '@/modules/methodology';
import { ContactSection } from '@/components/ContactSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { useActiveSection } from '@/shared/lib/useActiveSection';
import { useSectionNavigation } from '@/shared/lib/useSectionNavigation';
import { FluidBackground } from '@/shared/ui';
import type { SectionId } from '@/shared/types/section';

const ALL_SECTIONS: SectionId[] = ['inicio', ...NAV_ITEMS.map((item) => item.id)];

export default function App() {
  const activeSection = useActiveSection(ALL_SECTIONS);
  const scrollToSection = useSectionNavigation();

  return (
    <div className="relative min-h-screen text-[#F4F4F6]">
      <FluidBackground />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      <SectionIndicator activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <Hero onNavigate={scrollToSection} />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <MethodologySection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
