import Image from 'next/image';
import { WHATSAPP_HREF } from '@/modules/contact/data/channels';

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed right-6 bottom-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent/60 bg-surface/90 shadow-[0_10px_30px_rgba(59,130,246,0.35)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Image src="/wp-icon.svg" alt="" width={30} height={30} unoptimized />
    </a>
  );
}
