import { z } from 'zod';

export const PROJECT_TYPES = [
  'Plataforma web / SaaS',
  'Arquitectura cloud',
  'Integración / legado',
  'Equipo dedicado',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Ingrese su nombre.'),
  email: z
    .string()
    .trim()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Ingrese un correo válido.'),
  projectType: z.enum(PROJECT_TYPES),
  message: z.string().trim().min(10, 'Cuéntenos brevemente qué necesita construir.'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ContactFormErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export function validateContact(form: ContactFormValues): ContactFormErrors {
  const result = contactSchema.safeParse(form);
  if (result.success) return {};

  const errors: ContactFormErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field === 'name' || field === 'email' || field === 'message') {
      errors[field] = issue.message;
    }
  }
  return errors;
}
