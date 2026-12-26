import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAuth } from '@/lib/auth/server';
import { SignOutButton } from '@/modules/auth/components/SignOutButton';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Panel | flp-dev',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const { data: session } = await getAuth().getSession();
  if (!session?.user) redirect('/auth/sign-in');

  const { user } = session;

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16 lg:px-8">
      <header className="flex flex-wrap items-start justify-between gap-6 border-b border-rule pb-8">
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3 uppercase">flp-dev / admin</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Panel de administración
          </h1>
        </div>
        <SignOutButton />
      </header>

      <section aria-labelledby="session-title" className="mt-8">
        <h2 id="session-title" className="font-mono text-[11px] tracking-[0.14em] text-ink-3 uppercase">
          Sesión activa
        </h2>
        <dl className="mt-4 divide-y divide-rule rounded-xl border border-rule-strong bg-surface">
          <div className="grid gap-1 px-5 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-sm text-ink-3">Nombre</dt>
            <dd className="text-sm text-ink">{user.name}</dd>
          </div>
          <div className="grid gap-1 px-5 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-sm text-ink-3">Email</dt>
            <dd className="font-mono text-sm break-all text-ink">{user.email}</dd>
          </div>
          <div className="grid gap-1 px-5 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-sm text-ink-3">ID de usuario</dt>
            <dd className="font-mono text-sm break-all text-ink-2">{user.id}</dd>
          </div>
        </dl>
      </section>

      <p className="mt-8 text-sm text-ink-3">
        <Link
          href="/"
          className="rounded-sm text-accent-soft underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Volver al sitio
        </Link>
      </p>
    </div>
  );
}
