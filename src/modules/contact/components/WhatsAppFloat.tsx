'use client';

import Image from 'next/image';
import { WHATSAPP_HREF } from '@/modules/contact/data/channels';
import { CONTACT_COPY } from '@/data/i18n/contact';
import { useI18n } from '@/shared/i18n';

export function WhatsAppFloat() {
  const { t } = useI18n();

  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(CONTACT_COPY.whatsappAria)}
      className="fixed right-6 bottom-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent/60 bg-surface/90 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Image src="/wp-icon.svg" alt="" width={30} height={30} unoptimized />
    </a>
  );
}
