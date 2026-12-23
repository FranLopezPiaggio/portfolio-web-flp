import type { LocalizedText } from '@/shared/i18n';

export const SERVICES_COPY = {
  title: {
    es: 'Capacidades técnicas principales',
    en: 'Core technical capabilities',
    pt: 'Principais capacidades técnicas',
  },
  description: {
    es: 'Un equipo senior por proyecto, sin capas intermedias entre la arquitectura y el código que corre en producción.',
    en: 'A senior team per project, with no layers between architecture and the code running in production.',
    pt: 'Uma equipe sênior por projeto, sem camadas intermediárias entre a arquitetura e o código em produção.',
  },
  aiLink: {
    es: 'Integraciones AI',
    en: 'AI integrations',
    pt: 'Integrações de IA',
  },
} satisfies Record<string, LocalizedText>;
