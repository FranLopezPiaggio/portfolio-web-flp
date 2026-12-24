import type { ReactNode } from 'react';

interface ScrollSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  rhythm?: 'default' | 'tight' | 'airy';
  divider?: boolean;
}

const RHYTHM: Record<NonNullable<ScrollSectionProps['rhythm']>, string> = {
  default: 'py-28 sm:py-36 lg:py-44',
  tight: 'py-20 sm:py-24 lg:py-28',
  airy: 'py-32 sm:py-44 lg:py-52',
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
