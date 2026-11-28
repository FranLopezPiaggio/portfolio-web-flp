import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import {
  AGENCY_PRINCIPLES,
  CAPABILITIES,
  HERO_METRICS,
  NAV_ITEMS,
} from './data/agencyData';
import { FluidBackground } from './components/FluidBackground';
import { Navbar } from './components/Navbar';
import { ScrollSection } from './components/ScrollSection';
import { ProjectsSection } from './components/ProjectsSection';
import { MethodologySection } from './components/MethodologySection';
import { ContactSection } from './components/ContactSection';

const ALL_SECTIONS = ['inicio', ...NAV_ITEMS.map((item) => item.id)];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroScrollProgress, [0, 1], [0, -72]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 0.78, 1], [1, 0.55, 0.15]);
  const heroScale = useTransform(heroScrollProgress, [0, 1], [1, 0.97]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    ALL_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -48% 0px',
          threshold: 0,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-[#F4F4F6]">
      <FluidBackground />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Subtle desktop vertical SPA chapter navigator */}
      <aside
        aria-label="Indicador de secciones"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {ALL_SECTIONS.map((sectionId, idx) => {
          const isActive = activeSection === sectionId;
          const label =
            sectionId === 'inicio'
              ? 'Inicio'
              : NAV_ITEMS.find((n) => n.id === sectionId)?.label ?? sectionId;
          return (
            <button
              key={sectionId}
              type="button"
              onClick={() => scrollToSection(sectionId)}
              aria-label={`Ir a ${label}`}
              className="group flex items-center gap-2.5 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <span
                className={`text-[11px] font-medium transition-opacity duration-150 ${
                  isActive
                    ? 'text-white opacity-100'
                    : 'text-[#8E8E98] opacity-0 group-hover:opacity-100'
                }`}
              >
                0{idx + 1} · {label}
              </span>
              <span
                aria-hidden="true"
                className={`block h-px transition-all duration-200 ${
                  isActive ? 'w-6 bg-white' : 'w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="inicio"
          ref={heroRef}
          className="relative flex min-h-screen flex-col justify-between pt-32 pb-20 sm:pt-40 sm:pb-24"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: heroY, opacity: heroOpacity, scale: heroScale }
            }
            className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-6 lg:px-8 will-change-transform"
          >
            <div className="max-w-3xl">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-medium text-[#A1A1AA]"
              >
                Software a medida · Arquitectura escalable
              </motion.p>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-[clamp(2.45rem,5.4vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-white"
              >
                Software diseñado para escalar sin fricción.
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
              >
                Construimos plataformas web y sistemas cloud de misión crítica para empresas en
                crecimiento.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 flex flex-wrap items-center gap-7"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('contacto')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#060607] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E4E4E7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <span>Agendar reunión</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('proyectos')}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#D4D4D8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                >
                  <span>Ver proyectos</span>
                  <ArrowDown className="h-4 w-4 text-[#8E8E98]" />
                </button>
              </motion.div>
            </div>

            {/* Clean full-width metric strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-28 grid grid-cols-2 gap-y-8 border-t border-white/[0.08] pt-10 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-white/[0.08]"
            >
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="lg:px-8 lg:first:pl-0">
                  <p className="font-mono text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm text-[#8E8E98]">{metric.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* 2. PRESENTACIÓN, VISIÓN, MISIÓN Y QUIÉNES SOMOS */}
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

          {/* Visión & Misión */}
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

          {/* Quiénes somos */}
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

        {/* 3. QUÉ HACEMOS */}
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

        {/* 4. PROYECTOS */}
        <ProjectsSection />

        {/* 5. METODOLOGÍA */}
        <MethodologySection />

        {/* 6. CONTACTO */}
        <ContactSection />
      </main>

      {/* Quiet footer */}
      <footer className="border-t border-white/[0.08] bg-[#050506]/90">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between lg:px-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('inicio');
            }}
            className="font-display text-base font-semibold tracking-tight text-white"
          >
            Kadro
          </a>

          <nav aria-label="Navegación de pie de página" className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="text-xs text-[#8E8E98] whitespace-nowrap transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-[#71717A] tabular-nums">
            © {new Date().getFullYear()} Kadro
          </p>
        </div>
      </footer>
    </div>
  );
}
