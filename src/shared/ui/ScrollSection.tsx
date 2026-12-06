import type { ReactNode } from 'react';

interface ScrollSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function ScrollSection({ id, children, className = '' }: ScrollSectionProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 border-t border-rule py-28 sm:py-36 lg:py-44 ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">{children}</div>
    </section>
  );
}
