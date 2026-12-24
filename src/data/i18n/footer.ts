import type { LocalizedText } from '@/shared/i18n';

export const FOOTER_COPY = {
  headline: {
    es: 'Construyamos el próximo sistema.',
    en: "Let's build the next system.",
    pt: 'Vamos construir o próximo sistema.',
  },
  portfolio: {
    es: 'Portfolio',
    en: 'Portfolio',
    pt: 'Portfólio',
  },
  blog: {
    es: 'Blog',
    en: 'Blog',
    pt: 'Blog',
  },
  aiIntegrations: {
    es: 'Integraciones AI',
    en: 'AI integrations',
    pt: 'Integrações de IA',
  },
  location: {
    es: 'Buenos Aires / Remoto',
    en: 'Buenos Aires / Remote',
    pt: 'Buenos Aires / Remoto',
  },
} satisfies Record<string, LocalizedText>;
