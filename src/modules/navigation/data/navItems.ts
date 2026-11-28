import type { SectionId } from '@/shared/types/section';

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'metodologia', label: 'Metodología' },
  { id: 'contacto', label: 'Contacto' },
];
