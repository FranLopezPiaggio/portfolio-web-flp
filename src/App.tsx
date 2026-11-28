'use client';

import { AGENCY_PRINCIPLES } from '@/modules/about/data/principles';
import { CAPABILITIES } from '@/modules/services/data/capabilities';
import { Footer, Navbar, NAV_ITEMS, SectionIndicator } from '@/modules/navigation';
import { Hero } from '@/modules/hero';
import { MethodologySection } from '@/modules/methodology';
import { ContactSection } from '@/components/ContactSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { useActiveSection } from '@/shared/lib/useActiveSection';
import { useSectionNavigation } from '@/shared/lib/useSectionNavigation';
import { FluidBackground, ScrollSection } from '@/shared/ui';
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

        <ScrollSection id="nosotros">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#9A9AA3]">Presentación</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ingeniería sobria para sistemas que no se detienen
              </h2>
            </div>

            <div className="lg:col-span-8 lg:pt-8">
              <p className="text-lg leading-relaxed text-[#E4E4E7] sm:text-xl">
                Acompañamos a compañías que superaron las herramientas genéricas. Diseñamos software
                a medida con arquitectura limpia, rendimiento medible y código preparado para
                evolucionar con total autonomía.
              </p>
            </div>
          </div>

          <div className="mt-24 grid grid-cols-1 border-t border-b border-white/[0.08] md:grid-cols-2 md:divide-x md:divide-white/[0.08]">
            <div className="py-12 md:pr-14">
              <p className="font-mono text-xs text-[#8E8E98]">Visión</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Referentes en software de misión crítica
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA]">
                Que cada sistema que construimos establezca un estándar de estabilidad, velocidad y
                larga vida útil en su industria.
              </p>
            </div>

            <div className="border-t border-white/[0.08] py-12 md:border-t-0 md:pl-14">
              <p className="font-mono text-xs text-[#8E8E98]">Misión</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Convertir procesos complejos en ventajas escalables
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA]">
                Resolver cuellos de botella operativos mediante ingeniería precisa, ciclos cortos y
                trato directo sin intermediarios.
              </p>
            </div>
          </div>

          <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#9A9AA3]">Quiénes somos</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Células compactas de ingenieros y diseñadores senior
              </h3>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                {AGENCY_PRINCIPLES.map((principle, idx) => (
                  <div
                    key={principle.title}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-mono text-xs text-[#71717A] tabular-nums sm:col-span-2 sm:pt-1">
                      0{idx + 1}.
                    </span>
                    <div className="sm:col-span-10">
                      <h4 className="text-base font-semibold text-white">{principle.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {principle.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollSection>

        <ScrollSection id="servicios">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#9A9AA3]">Qué hacemos</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Capacidades técnicas principales
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {CAPABILITIES.map((cap) => (
              <article
                key={cap.number}
                className={`flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0B0B0E]/85 p-8 transition-colors duration-200 hover:border-white/[0.18] sm:p-10 ${
                  cap.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <span className="font-mono text-xs text-[#8E8E98] tabular-nums">{cap.number}</span>
                <div className="mt-8">
                  <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {cap.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#A1A1AA]">
                    {cap.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </ScrollSection>

        <ProjectsSection />
        <MethodologySection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
