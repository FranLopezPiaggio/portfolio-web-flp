'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth/client';

type AuthMode = 'sign-in' | 'sign-up';
type AuthErrorLike = { status?: number; code?: string; message?: string };

const inputClass =
  'mt-2 min-h-[46px] w-full rounded-md border border-rule-strong bg-surface-input px-3 py-2.5 text-sm text-ink placeholder:text-ink-4 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent disabled:opacity-55 disabled:cursor-not-allowed';
const labelClass = 'block font-mono text-[11px] tracking-[0.1em] text-ink-3 uppercase';

const COPY: Record<AuthMode, { title: string; submit: string; pending: string; switchText: string; switchLabel: string; switchHref: string }> = {
  'sign-in': {
    title: 'Ingresar al panel',
    submit: 'Ingresar',
    pending: 'Ingresando…',
    switchText: '¿No tenés cuenta?',
    switchLabel: 'Crear cuenta',
    switchHref: '/auth/sign-up',
  },
  'sign-up': {
    title: 'Crear cuenta',
    submit: 'Crear cuenta',
    pending: 'Creando cuenta…',
    switchText: '¿Ya tenés cuenta?',
    switchLabel: 'Ingresar',
    switchHref: '/auth/sign-in',
  },
};

function describeError(error: AuthErrorLike): string {
  if (error.status === 401) return 'Email o contraseña incorrectos.';
  if (error.status === 422 || error.code === 'USER_ALREADY_EXISTS') {
    return 'Ya existe una cuenta con ese email. Probá ingresar.';
  }
  if (!error.status) return 'No se pudo conectar con el servidor. Intentá de nuevo.';
  return error.message ?? 'No se pudo completar la operación.';
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const copy = COPY[mode];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const name = String(data.get('name') ?? '').trim();

    setPending(true);
    setError(null);

    try {
      const result =
        mode === 'sign-up'
          ? await authClient.signUp.email({ email, password, name: name || email.split('@')[0] })
          : await authClient.signIn.email({ email, password });

      if (result.error) {
        setError(describeError(result.error as unknown as AuthErrorLike));
        return;
      }

      router.replace('/admin');
      router.refresh();
    } catch {
      setError('No se pudo conectar con el servidor. Intentá de nuevo.');
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      aria-labelledby="auth-title"
      className="rounded-xl border border-rule-strong bg-surface p-6 sm:p-8"
    >
      <h1 id="auth-title" className="text-2xl font-semibold tracking-tight text-ink">
        {copy.title}
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        {mode === 'sign-up' && (
          <div>
            <label htmlFor="auth-name" className={labelClass}>
              Nombre
            </label>
            <input
              id="auth-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              className={inputClass}
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className={labelClass}>
            Email
          </label>
          <input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="auth-password" className={labelClass}>
            Contraseña
          </label>
          <input
            id="auth-password"
            name="password"
            type="password"
            autoComplete={mode === 'sign-up' ? 'new-password' : 'current-password'}
            required
            minLength={8}
            className={inputClass}
          />
        </div>

        {error && (
          <p
            role="alert"
            aria-live="polite"
            className="rounded-md border border-red-400/30 bg-red-400/10 px-3 py-2 text-sm text-red-200"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-55"
        >
          {pending ? copy.pending : copy.submit}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-3">
        {copy.switchText}{' '}
        <Link
          href={copy.switchHref}
          className="rounded-sm text-accent-soft underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {copy.switchLabel}
        </Link>
      </p>
    </section>
  );
}
