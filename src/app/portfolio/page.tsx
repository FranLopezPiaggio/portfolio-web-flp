import type { Metadata } from 'next';
import { PortfolioPage } from '@/modules/portfolio';
import { SecondaryPageShell } from '@/modules/shell/components/SecondaryPageShell';

export const metadata: Metadata = {
  title: 'Portfolio — flp-dev',
  description:
    'Casos demostrativos de plataformas, integraciones y productos de software a medida construidos por flp-dev.',
};

export default function Portfolio() {
  return (
    <SecondaryPageShell>
      <PortfolioPage />
    </SecondaryPageShell>
  );
}
