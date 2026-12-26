'use client';

import { useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import { useI18n } from '@/shared/i18n';
import { EASE_OUT_EXPO } from '@/shared/motion/physics';
import { useReducedMotion } from '@/shared/motion/useReducedMotion';
import { submitInquiry } from '@/modules/diagnostic/lib/submitInquiry';
import { useModalFocus } from '@/modules/diagnostic/lib/useModalFocus';

interface InquiryModalProps {
  context: string;
  accent?: string;
  onClose: () => void;
}

const inputClass =
  'mt-2 min-h-[46px] w-full rounded-md border border-rule-strong bg-surface-input px-3 py-2.5 text-sm text-ink placeholder:text-ink-4 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent disabled:opacity-55 disabled:cursor-not-allowed';
const labelClass = 'block font-mono text-[11px] tracking-[0.1em] text-ink-3 uppercase';

export function InquiryModal({ context, accent, onClose }: InquiryModalProps) {
  const { locale, t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [form, setForm] = useState({
    name: '',
    business: '',
    sector: '',
    message: context,
    contact: '',
    link: '',
  });
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const titleId = 'inquiry-modal-title';

  useModalFocus(panelRef, closeButtonRef, onClose);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitting(true);
    try {
      const result = await submitInquiry({
        type: 'presupuesto',
        locale,
        context,
        ...form,
      });
      setConfirmation(
        t(result.status === 'sent' ? DIAGNOSTIC_COPY.inquirySent : DIAGNOSTIC_COPY.inquiryConfirmation)
      );
    } catch {
      setConfirmation(t(DIAGNOSTIC_COPY.inquiryConfirmation));
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_OUT_EXPO }}
        className="relative max-h-[90svh] w-[95vw] max-w-xl overflow-y-auto rounded-xl border border-rule-strong bg-surface-chat p-6 text-ink sm:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t(DIAGNOSTIC_COPY.inquiryClose)}
          className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-md border border-rule-strong bg-canvas/85 text-ink-2 transition-colors hover:bg-white/[0.08] hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 id={titleId} className="pr-12 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {t(DIAGNOSTIC_COPY.inquiryTitle)}
        </h2>

        {confirmation ? (
          <p role="status" className="mt-6 text-sm leading-relaxed text-ink-2">
            {confirmation}
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <p className="border-l border-accent pl-3 font-mono text-[11px] leading-relaxed text-ink-3">
              {t(DIAGNOSTIC_COPY.inquiryContext)}: {context}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-name" className={labelClass}>{t(DIAGNOSTIC_COPY.inquiryName)}</label>
                <input
                  id="inq-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={error && !form.name.trim()}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="inq-business" className={labelClass}>{t(DIAGNOSTIC_COPY.inquiryBusiness)}</label>
                <input
                  id="inq-business"
                  type="text"
                  value={form.business}
                  onChange={(e) => setForm({ ...form, business: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="inq-sector" className={labelClass}>{t(DIAGNOSTIC_COPY.inquirySector)}</label>
                <input
                  id="inq-sector"
                  type="text"
                  value={form.sector}
                  onChange={(e) => setForm({ ...form, sector: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="inq-contact" className={labelClass}>{t(DIAGNOSTIC_COPY.inquiryContact)}</label>
                <input
                  id="inq-contact"
                  type="text"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  aria-invalid={error && !form.contact.trim()}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="inq-message" className={labelClass}>{t(DIAGNOSTIC_COPY.inquiryMessage)}</label>
              <textarea
                id="inq-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                aria-invalid={error && !form.message.trim()}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="inq-link" className={labelClass}>{t(DIAGNOSTIC_COPY.inquiryLink)}</label>
              <input
                id="inq-link"
                type="text"
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                className={inputClass}
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-ink-2">
                {t(DIAGNOSTIC_COPY.validationRequired)}
              </p>
            )}

            <button
              type="submit"
              style={accent ? { borderColor: accent } : undefined}
              className={`inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.99] disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer ${accent ? 'border' : ''}`}
              disabled={submitting}
              aria-busy={submitting}
            >
              {t(DIAGNOSTIC_COPY.inquirySubmit)}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>,
    document.body
  );
}
