import type { ReactNode } from 'react';

interface ScrollSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  rhythm?: 'default' | 'tight';
  divider?: boolean;
}

const RHYTHM: Record<NonNullable<ScrollSectionProps['rhythm']>, string> = {
  default: 'py-20 sm:py-28',
  tight: 'py-14 sm:py-20',
};

export function ScrollSection({
  id,
  children,
  className = '',
  rhythm = 'default',
  divider = true,
}: ScrollSectionProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 ${divider ? 'border-t border-rule' : ''} ${RHYTHM[rhythm]} ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">{children}</div>
    </section>
  );
}
