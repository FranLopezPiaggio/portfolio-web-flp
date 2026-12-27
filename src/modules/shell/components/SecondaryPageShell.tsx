'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { WhatsAppFloat } from '@/modules/contact';
import { Footer, Navbar } from '@/modules/navigation';
import { ParallaxVideoBackground } from '@/shared/motion/ParallaxVideoBackground';
import type { SectionId } from '@/shared/types/section';

export function SecondaryPageShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const navigateToSection = (sectionId: SectionId) => {
    router.push(`/#${sectionId}`);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-ink">
      <ParallaxVideoBackground />
      <Navbar onNavigate={navigateToSection} homeHref="/" showProgress={false} />

      <main className="relative z-10 pt-16">{children}</main>

      <div className="relative z-10">
        <Footer onNavigate={navigateToSection} homeHref="/" />
      </div>
      <WhatsAppFloat />
    </div>
  );
}
