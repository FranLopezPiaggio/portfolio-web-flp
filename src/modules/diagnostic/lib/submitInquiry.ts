import { CONTACT_ENDPOINT } from '@/data/config/contact';

export interface InquiryPayload {
  type: 'presupuesto' | 'muestra';
  locale: string;
  context?: string;
  name?: string;
  business?: string;
  sector?: string;
  message?: string;
  contact: string;
  link?: string;
}

export interface InquiryResult {
  status: 'sent' | 'pending';
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  if (CONTACT_ENDPOINT.startsWith('[')) return { status: 'pending' };

  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Inquiry delivery failed');
  return { status: 'sent' };
}
