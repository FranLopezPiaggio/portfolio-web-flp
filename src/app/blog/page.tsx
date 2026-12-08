import type { Metadata } from 'next';
import { BlogIndexPage } from '@/modules/blog';
import { SecondaryPageShell } from '@/modules/shell/components/SecondaryPageShell';

export const metadata: Metadata = {
  title: 'Notas de ingeniería — flp-dev',
  description:
    'Notas sobre arquitectura evolutiva, integración de sistemas y operación de software a medida.',
};

export default function Blog() {
  return (
    <SecondaryPageShell>
      <BlogIndexPage />
    </SecondaryPageShell>
  );
}
