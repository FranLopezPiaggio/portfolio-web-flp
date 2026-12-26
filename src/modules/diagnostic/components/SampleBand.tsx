'use client';

import { useState, type FormEvent } from 'react';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import { useI18n } from '@/shared/i18n';
import { submitInquiry } from '@/modules/diagnostic/lib/submitInquiry';

const inputClass =
  'mt-2 min-h-[46px] w-full rounded-md border border-rule-strong bg-surface-input px-3 py-2.5 text-sm text-ink placeholder:text-ink-4 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent disabled:opacity-55 disabled:cursor-not-allowed';
const labelClass = 'block font-mono text-[11px] tracking-[0.1em] text-ink-3 uppercase';

export function SampleBand() {
  const { locale, t } = useI18n();
  const [handle, setHandle] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!handle.trim() || !contact.trim()) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitting(true);
    try {
      await submitInquiry({ type: 'muestra', locale, contact, link: handle });
      setConfirmed(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="muestra-ig"
      className="scroll-mt-24 border-t border-rule pt-16 pb-4 sm:pt-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <h3 className="max-w-lg text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {t(DIAGNOSTIC_COPY.sampleTitle)}
          </h3>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-3">
            {t(DIAGNOSTIC_COPY.sampleBody)}
          </p>
        </div>

        <div className="lg:col-span-6">
          {confirmed ? (
            <p role="status" className="rounded-md border border-rule-strong bg-surface-chat p-5 text-sm leading-relaxed text-ink-2">
              {t(DIAGNOSTIC_COPY.sampleConfirmation)}
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="sample-handle" className={labelClass}>
                  {t(DIAGNOSTIC_COPY.sampleHandlePlaceholder)}
                </label>
                <input
                  id="sample-handle"
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  aria-invalid={error && !handle.trim()}
                  placeholder={t(DIAGNOSTIC_COPY.sampleHandlePlaceholder)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="sample-contact" className={labelClass}>
                  {t(DIAGNOSTIC_COPY.sampleContactPlaceholder)}
                </label>
                <input
                  id="sample-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  aria-invalid={error && !contact.trim()}
                  placeholder={t(DIAGNOSTIC_COPY.sampleContactPlaceholder)}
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
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.99] disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto cursor-pointer"
                disabled={submitting}
                aria-busy={submitting}
              >
                {t(DIAGNOSTIC_COPY.sampleCta)}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
