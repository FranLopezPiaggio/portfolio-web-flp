'use client';

import { AboutSection } from '@/modules/about';
import { ServicesSection } from '@/modules/services';
import { Footer, Navbar, NAV_ITEMS, SectionIndicator } from '@/modules/navigation';
import { Hero } from '@/modules/hero';
import { ContactSection } from '@/modules/contact';
import { MethodologySection } from '@/modules/methodology';
import { ProjectsSection } from '@/modules/projects';
import { useActiveSection } from '@/shared/lib/useActiveSection';
import { useSectionNavigation } from '@/shared/lib/useSectionNavigation';
import { GlobalParallaxBackground, type ParallaxItem } from '@/shared/motion';
import { FluidBackground } from '@/shared/ui';
import type { SectionId } from '@/shared/types/section';

const ALL_SECTIONS: SectionId[] = ['inicio', ...NAV_ITEMS.map((item) => item.id)];

const backgroundItems: ParallaxItem[] = [
  {
    id: 'global-axis',
    src: '/motion/shape-axis.svg',
    className: 'left-[8%] top-[12%] h-[26rem] w-[26rem] opacity-[0.06]',
    yRange: ['0%', '-26%'],
    rotateRange: [0, 18],
  },
  {
    id: 'global-grid',
    src: '/motion/shape-grid.svg',
    className: 'right-[6%] top-[52%] h-[22rem] w-[22rem] opacity-[0.05]',
    yRange: ['10%', '-18%'],
    rotateRange: [0, -12],
  },
];

export default function App() {
  const activeSection = useActiveSection(ALL_SECTIONS);
  const scrollToSection = useSectionNavigation();

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#F4F4F6]">
      <FluidBackground />
      <GlobalParallaxBackground items={backgroundItems} />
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
