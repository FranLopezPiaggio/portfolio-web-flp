import type { ReactNode } from 'react';
import { PageTransition } from '@/shared/motion';

export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
