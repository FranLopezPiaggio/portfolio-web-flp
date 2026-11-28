import { CAPABILITIES } from '@/modules/services/data/capabilities';
import { ParallaxSection, SlideIn, type ParallaxItem } from '@/shared/motion';

const parallaxItems: ParallaxItem[] = [
  {
    id: 'axis-left',
    src: '/motion/shape-axis.webp',
    className: '-left-16 top-10 h-64 w-64 opacity-40 md:h-80 md:w-80',
    yRange: ['-12%', '18%'],
    rotateRange: [-10, 12],
  },
  {
    id: 'grid-right',
    src: '/motion/shape-grid.webp',
    className: '-right-20 bottom-0 h-72 w-72 opacity-30 md:h-96 md:w-96',
    yRange: ['18%', '-20%'],
    rotateRange: [8, -8],
  },
];

export function ServicesSection() {
  return (
    <ParallaxSection
      id="servicios"
      items={parallaxItems}
      className="scroll-mt-20 border-t border-white/[0.08] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SlideIn direction="left">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#9A9AA3]">Qué hacemos</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Capacidades técnicas principales
            </h2>
          </div>
        </SlideIn>

        <SlideIn direction="right" delay={0.12} className="mt-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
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
        </SlideIn>
      </div>
    </ParallaxSection>
  );
}
