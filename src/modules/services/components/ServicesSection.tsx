import { CAPABILITIES } from '@/modules/services/data/capabilities';
import { ScrollSection } from '@/shared/ui';

export function ServicesSection() {
  return (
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
  );
}
