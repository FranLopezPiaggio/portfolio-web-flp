import { AGENCY_PRINCIPLES } from '@/modules/about/data/principles';
import { SlideIn } from '@/shared/motion';
import { ScrollSection } from '@/shared/ui';

export function AboutSection() {
  return (
    <ScrollSection id="nosotros">
      <SlideIn direction="left">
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
      </SlideIn>

      <SlideIn direction="right">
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
      </SlideIn>

      <SlideIn direction="left" delay={0.1}>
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
      </SlideIn>
    </ScrollSection>
  );
}
