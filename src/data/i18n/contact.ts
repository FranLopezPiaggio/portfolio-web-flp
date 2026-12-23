import type { LocalizedText } from '@/shared/i18n';

export const CONTACT_COPY = {
  title: {
    es: 'Hablemos de su próximo proyecto',
    en: "Let's talk about your next project",
    pt: 'Vamos conversar sobre seu próximo projeto',
  },
  description: {
    es: 'Respondemos en menos de 24 horas hábiles con un diagnóstico técnico inicial.',
    en: 'We reply within 24 business hours with an initial technical assessment.',
    pt: 'Respondemos em menos de 24 horas úteis com uma avaliação técnica inicial.',
  },
  email: {
    es: 'Email',
    en: 'Email',
    pt: 'E-mail',
  },
  whatsapp: {
    es: 'WhatsApp',
    en: 'WhatsApp',
    pt: 'WhatsApp',
  },
  whatsappAria: {
    es: 'Contactar por WhatsApp',
    en: 'Contact via WhatsApp',
    pt: 'Contatar pelo WhatsApp',
  },
  base: {
    es: 'Base',
    en: 'Base',
    pt: 'Base',
  },
  baseValue: {
    es: 'Buenos Aires · Madrid',
    en: 'Buenos Aires · Madrid',
    pt: 'Buenos Aires · Madri',
  },
  modality: {
    es: 'Modalidad',
    en: 'Engagement',
    pt: 'Modalidade',
  },
  modalityValue: {
    es: 'Remoto',
    en: 'Remote',
    pt: 'Remoto',
  },
  response: {
    es: 'Respuesta',
    en: 'Response',
    pt: 'Resposta',
  },
  responseValue: {
    es: '< 24 h hábiles',
    en: '< 24 business hours',
    pt: '< 24 horas úteis',
  },
  zone: {
    es: 'Zona',
    en: 'Time zone',
    pt: 'Fuso',
  },
} satisfies Record<string, LocalizedText>;
