import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  CONTACT_EMAIL,
  MAILTO_HREF,
  WHATSAPP_DISPLAY,
  WHATSAPP_HREF,
} from '@/modules/contact/data/channels';
import { ScrollSection } from '@/shared/ui';

const channelClass =
  'group flex items-center justify-between gap-6 border-b border-rule py-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

export function ContactSection() {
  return (
    <ScrollSection id="contacto">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <h2 className="max-w-lg text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Hablemos de su próximo proyecto
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-3">
            Respondemos en menos de 24 horas hábiles con un diagnóstico técnico inicial.
          </p>
          <p className="mt-8 font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
            Sin formularios · Directo con ingeniería
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="border-t border-rule">
            <a href={MAILTO_HREF} className={channelClass}>
              <span className="min-w-0">
                <span className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                  Email
                </span>
                <span className="mt-2 block truncate text-xl font-medium text-ink transition-colors group-hover:text-white sm:text-2xl">
                  {CONTACT_EMAIL}
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-4 transition-colors group-hover:text-accent" />
            </a>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className={channelClass}
            >
              <span className="min-w-0">
                <span className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                  WhatsApp
                </span>
                <span className="mt-2 block text-xl font-medium tabular-nums text-ink transition-colors group-hover:text-white sm:text-2xl">
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
              <MessageCircle className="h-5 w-5 shrink-0 text-ink-4 transition-colors group-hover:text-accent" />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">Base</dt>
              <dd className="mt-1.5 text-ink-2">Buenos Aires · Madrid</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                Modalidad
              </dt>
              <dd className="mt-1.5 text-ink-2">Remoto</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">
                Respuesta
              </dt>
              <dd className="mt-1.5 text-ink-2">&lt; 24 h hábiles</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-4 uppercase">Zona</dt>
              <dd className="mt-1.5 text-ink-2">GMT-3 / GMT+1</dd>
            </div>
          </dl>
        </div>
      </div>
    </ScrollSection>
  );
}
