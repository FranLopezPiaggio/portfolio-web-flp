'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { WHATSAPP_HREF } from '@/modules/contact/data/channels';
import { CONTACT_COPY } from '@/data/i18n/contact';
import { useI18n } from '@/shared/i18n';

const HIDE_SECTION_IDS = ['contacto', 'diagnostico'] as const;

export function WhatsAppFloat() {
  const { t } = useI18n();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = HIDE_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => setHidden(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.1 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(CONTACT_COPY.whatsappAria)}
      className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-rule-strong bg-surface/90 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-6 sm:bottom-6"
    >
      <Image src="/wp-icon.svg" alt="" width={30} height={30} unoptimized />
    </a>
  );
}
