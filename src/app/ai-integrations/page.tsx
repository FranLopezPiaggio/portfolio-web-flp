import type { Metadata } from 'next';
import { AiIntegrationsPage } from '@/modules/ai';
import { SecondaryPageShell } from '@/modules/shell/components/SecondaryPageShell';

export const metadata: Metadata = {
  title: 'Integraciones AI — flp-dev',
  description:
    'Integración de AI en flujos de trabajo existentes con permisos, trazabilidad y revisión humana donde el riesgo lo exige.',
};

export default function AiIntegrations() {
  return (
    <SecondaryPageShell>
      <AiIntegrationsPage />
    </SecondaryPageShell>
  );
}
