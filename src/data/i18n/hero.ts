import type { LocalizedText } from '@/shared/i18n';

export interface HeroCopy {
  eyebrow: LocalizedText;
  h1Line1: LocalizedText;
  h1Line2: LocalizedText;
  subtitle: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
}

export const HERO_COPY: HeroCopy = {
  eyebrow: {
    es: 'Tecnología, producto digital y marketing en un solo lugar · Argentina & Exterior',
    en: 'Technology, digital product and marketing in one place · Argentina & Abroad',
    pt: 'Tecnologia, produto digital e marketing em um só lugar · Argentina & Exterior',
  },
  h1Line1: {
    es: 'Tu negocio ya sabe vender.',
    en: 'Your business already knows how to sell.',
    pt: 'Seu negócio já sabe vender.',
  },
  h1Line2: {
    es: 'Hagamos que tu web, tus sistemas y tus canales lo acompañen.',
    en: "Let's make your website, systems and channels keep up.",
    pt: 'Vamos fazer seu site, seus sistemas e seus canais acompanharem.',
  },
  subtitle: {
    es: 'Ayudo a empresas, PyMEs e instituciones a vender más, ordenar su operación y ganar presencia real. Sin jerga técnica, sin vueltas y construyendo a la par de como trabajás hoy.',
    en: 'I help companies, small businesses and institutions sell more, streamline operations and build real presence. No jargon, no detours, built alongside the way you work today.',
    pt: 'Ajudo empresas, PMEs e instituições a vender mais, organizar a operação e ganhar presença real. Sem jargão técnico, sem rodeios e construindo junto com a forma como você trabalha hoje.',
  },
  primaryCta: {
    es: 'Decime qué necesitás',
    en: 'Tell me what you need',
    pt: 'Me conta o que você precisa',
  },
  secondaryCta: {
    es: 'Ver muestra con mi IG / Web',
    en: 'See a mockup for my IG / Website',
    pt: 'Ver amostra com meu IG / Site',
  },
};
