import { WHATSAPP_NUMBER } from '@/data/config/contact';
import { DIAGNOSTIC_COPY } from '@/data/i18n/diagnostic';
import type { PainBranch, SubOption } from '@/data/decisionTree';
import type { Locale } from '@/shared/i18n';

export function buildDiagnosticWhatsAppHref(
  locale: Locale,
  branch: PainBranch | null,
  subOption: SubOption | null
): string {
  const context =
    branch && subOption
      ? `${branch.label[locale]} > ${subOption.label[locale]}`
      : branch
        ? branch.label[locale]
        : '';
  const message = `${DIAGNOSTIC_COPY.whatsappTemplate[locale]}${context ? ` ${context}` : ''}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCaseWhatsAppHref(locale: Locale, caseTitle: string): string {
  const message = `${DIAGNOSTIC_COPY.whatsappTemplate[locale]} ${caseTitle}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
