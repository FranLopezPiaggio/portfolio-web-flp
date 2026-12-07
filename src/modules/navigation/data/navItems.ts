import type { SectionId } from '@/shared/types/section';

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'proyectos', label: 'Trabajo' },
  { id: 'servicios', label: 'Capacidades' },
  { id: 'metodologia', label: 'Método' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
];
