import { ScrollSection } from '@/shared/ui';

const STATEMENTS = [
  {
    title: 'Visión',
    detail:
      'Que las empresas puedan crecer sin que su software se convierta en un límite. Queremos ser el socio técnico que deja sistemas claros, equipos autónomos y decisiones de arquitectura que sostienen el negocio a largo plazo.',
  },
  {
    title: 'Misión',
    detail:
      'Diseñamos y construimos software a medida para resolver problemas concretos de operación y escala. Trabajamos en células senior, entregamos en ciclos cortos y transferimos el conocimiento necesario para que cada cliente pueda evolucionar su producto con autonomía.',
  },
];

export function AboutSection() {
  return (
    <ScrollSection id="nosotros">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
            Identidad
          </p>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Células compactas de ingenieros y diseñadores senior
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-3">
            flp-dev es una agencia de desarrollo de software a medida para empresas en
            crecimiento. Entendemos el problema de negocio, diseñamos la arquitectura y dejamos
            sistemas que su equipo puede operar y evolucionar.
          </p>
        </div>

        <div className="space-y-10 lg:col-span-5 lg:justify-self-end">
          {STATEMENTS.map((statement) => (
            <div key={statement.title}>
              <h3 className="text-lg font-semibold tracking-tight text-ink">{statement.title}</h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-3">
                {statement.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ScrollSection>
  );
}
