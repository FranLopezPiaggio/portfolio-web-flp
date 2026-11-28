import Image from 'next/image';

const phone = '5493765402968';
const message = 'Hola, quiero hablar de un proyecto';
const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export function WhatsAppFloat() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed right-6 bottom-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent/60 bg-[#0B0B0E]/90 shadow-[0_10px_30px_rgba(59,130,246,0.35)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Image src="/wp-icon.svg" alt="" width={30} height={30} unoptimized />
    </a>
  );
}
