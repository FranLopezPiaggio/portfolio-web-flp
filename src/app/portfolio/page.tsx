import type { Metadata } from 'next';
import { PortfolioPage } from '@/modules/portfolio';
import { SecondaryPageShell } from '@/modules/shell/components/SecondaryPageShell';

export const metadata: Metadata = {
  title: 'Portfolio | flp-dev',
  description:
    'Casos reales de plataformas, e-commerce y presencia digital construidos por flp-dev.',
};

export default function Portfolio() {
  return (
    <SecondaryPageShell>
      <PortfolioPage />
    </SecondaryPageShell>
  );
}
