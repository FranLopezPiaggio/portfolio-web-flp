import type { LocalizedText } from '@/shared/i18n';
import type { SectionId } from '@/shared/types/section';

export interface NavItem {
  id: SectionId;
  label: LocalizedText;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'diagnostico',
    label: { es: 'Diagnóstico', en: 'Diagnosis', pt: 'Diagnóstico' },
  },
  {
    id: 'sobre-mi',
    label: { es: 'Quién soy', en: 'About me', pt: 'Quem sou' },
  },
];

export const FOOTER_SECTION_ITEMS: NavItem[] = [
  {
    id: 'proyectos',
    label: { es: 'Trabajo', en: 'Work', pt: 'Trabalho' },
  },
  {
    id: 'servicios',
    label: { es: 'Capacidades', en: 'Capabilities', pt: 'Capacidades' },
  },
  {
    id: 'metodologia',
    label: { es: 'Método', en: 'Process', pt: 'Método' },
  },
  {
    id: 'nosotros',
    label: { es: 'Nosotros', en: 'About', pt: 'Sobre' },
  },
  {
    id: 'contacto',
    label: { es: 'Contacto', en: 'Contact', pt: 'Contato' },
  },
];
