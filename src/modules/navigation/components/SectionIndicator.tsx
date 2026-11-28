'use client';

import { NAV_ITEMS } from '@/modules/navigation/data/navItems';
import type { SectionId } from '@/shared/types/section';

const ALL_SECTIONS: SectionId[] = ['inicio', ...NAV_ITEMS.map((item) => item.id)];

interface SectionIndicatorProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

export function SectionIndicator({ activeSection, onNavigate }: SectionIndicatorProps) {
  return (
    <aside
      aria-label="Indicador de secciones"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {ALL_SECTIONS.map((sectionId, idx) => {
        const isActive = activeSection === sectionId;
        const label =
          sectionId === 'inicio'
            ? 'Inicio'
            : NAV_ITEMS.find((n) => n.id === sectionId)?.label ?? sectionId;
        return (
          <button
            key={sectionId}
            type="button"
            onClick={() => onNavigate(sectionId)}
            aria-label={`Ir a ${label}`}
            className="group flex items-center gap-2.5 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <span
              className={`text-[11px] font-medium transition-opacity duration-150 ${
                isActive
                  ? 'text-white opacity-100'
                  : 'text-[#8E8E98] opacity-0 group-hover:opacity-100'
              }`}
            >
              0{idx + 1} · {label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-px transition-all duration-200 ${
                isActive
                  ? 'w-6 bg-white'
                  : 'w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/60'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
