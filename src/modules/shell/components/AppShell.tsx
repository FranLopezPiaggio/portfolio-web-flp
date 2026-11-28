'use client';

import type { ReactNode } from 'react';
import { WhatsAppFloat } from '@/modules/contact';
import { Hero } from '@/modules/hero';
import { Footer, Navbar, NAV_ITEMS, SectionIndicator } from '@/modules/navigation';
import { useActiveSection } from '@/shared/lib/useActiveSection';
import { useSectionNavigation } from '@/shared/lib/useSectionNavigation';
import { ScrollFrameCanvas } from '@/shared/motion';
import { FluidBackground } from '@/shared/ui';
import type { SectionId } from '@/shared/types/section';

const ALL_SECTIONS: SectionId[] = ['inicio', ...NAV_ITEMS.map((item) => item.id)];

export function AppShell({ children }: { children: ReactNode }) {
  const activeSection = useActiveSection(ALL_SECTIONS);
  const scrollToSection = useSectionNavigation();

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#F4F4F6]">
      <ScrollFrameCanvas frameCount={72} />
      <FluidBackground />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      <SectionIndicator activeSection={activeSection} onNavigate={scrollToSection} />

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
