import { createNeonAuth } from '@neon/auth/next/server';

export type NeonAuth = ReturnType<typeof createNeonAuth>;

let instance: NeonAuth | null = null;

export function isAuthConfigured(): boolean {
  return Boolean(process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_COOKIE_SECRET);
}

export function getAuth(): NeonAuth {
  if (instance) return instance;

  if (!isAuthConfigured()) {
    throw new Error(
      'Neon Auth no configurado: faltan NEON_AUTH_BASE_URL y NEON_AUTH_COOKIE_SECRET',
    );
  }

  instance = createNeonAuth({
    baseUrl: process.env.NEON_AUTH_BASE_URL!,
    cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
  });
  return instance;
}
