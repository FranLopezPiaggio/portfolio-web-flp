import type { LocalizedText } from '@/shared/i18n';

export const METHODOLOGY_COPY = {
  title: {
    es: 'Cómo trabajamos, paso a paso',
    en: 'How we work, step by step',
    pt: 'Como trabalhamos, passo a passo',
  },
  description: {
    es: 'Ciclos cortos, entregables concretos y una persona responsable por etapa.',
    en: 'Short cycles, concrete deliverables and one accountable owner per stage.',
    pt: 'Ciclos curtos, entregáveis concretos e uma pessoa responsável por etapa.',
  },
  stepLabel: {
    es: 'Paso',
    en: 'Step',
    pt: 'Etapa',
  },
  deliverables: {
    es: 'Entregables',
    en: 'Deliverables',
    pt: 'Entregáveis',
  },
  clientRole: {
    es: 'Su participación',
    en: 'Your involvement',
    pt: 'Sua participação',
  },
  previous: {
    es: 'Anterior',
    en: 'Previous',
    pt: 'Anterior',
  },
  next: {
    es: 'Siguiente',
    en: 'Next',
    pt: 'Próximo',
  },
  faqTitle: {
    es: 'Formatos de trabajo',
    en: 'Engagement formats',
    pt: 'Formatos de trabalho',
  },
  faqDescription: {
    es: 'Condiciones claras antes de empezar y entregables verificables en cada etapa.',
    en: 'Clear terms before we start and verifiable deliverables at every stage.',
    pt: 'Condições claras antes de começar e entregáveis verificáveis em cada etapa.',
  },
} satisfies Record<string, LocalizedText>;
