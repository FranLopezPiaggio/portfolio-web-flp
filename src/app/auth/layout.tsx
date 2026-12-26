import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/shared/ui';

export const metadata: Metadata = {
  title: 'Acceso | flp-dev',
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <Link
        href="/"
        aria-label="flp-dev — inicio"
        className="mb-10 inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <BrandLogo className="h-6 w-auto" />
      </Link>
      <main className="w-full max-w-sm">{children}</main>
    </div>
  );
}
