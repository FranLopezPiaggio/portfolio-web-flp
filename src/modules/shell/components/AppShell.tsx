'use client';

import type { ReactNode } from 'react';
import { WhatsAppFloat } from '@/modules/contact';
import { Hero } from '@/modules/hero';
import { Footer, Navbar } from '@/modules/navigation';
import { useActiveSection } from '@/shared/lib/useActiveSection';
import { useSectionNavigation } from '@/shared/lib/useSectionNavigation';
import { ParallaxVideoBackground } from '@/shared/motion/ParallaxVideoBackground';
import type { SectionId } from '@/shared/types/section';

const ALL_SECTIONS: SectionId[] = [
  'inicio',
  'diagnostico',
  'sobre-mi',
  'muestra-ig',
  'proyectos',
  'servicios',
  'metodologia',
  'nosotros',
  'contacto',
];

export function AppShell({ children }: { children: ReactNode }) {
  const activeSection = useActiveSection(ALL_SECTIONS);
  const scrollToSection = useSectionNavigation();

  return (
    <div className="relative min-h-screen overflow-x-clip text-ink">
      <ParallaxVideoBackground />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <Hero onNavigate={scrollToSection} />
        {children}
      </main>

      <div className="relative z-10">
        <Footer onNavigate={scrollToSection} />
      </div>
      <WhatsAppFloat />
    </div>
  );
}
