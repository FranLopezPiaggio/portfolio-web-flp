import type { SectionId } from '@/shared/types/section';

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [{ id: 'servicios', label: 'Servicios' }];
