export const LOCALES = ['es', 'en', 'pt'] as const;

export type Locale = (typeof LOCALES)[number];

export type LocalizedText = Record<Locale, string>;

export const HTML_LANG: Record<Locale, string> = {
  es: 'es',
  en: 'en',
  pt: 'pt-BR',
};
