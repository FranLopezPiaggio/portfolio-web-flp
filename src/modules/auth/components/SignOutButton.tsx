'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { authClient } from '@/lib/auth/client';

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleSignOut() {
    setPending(true);
    try {
      await authClient.signOut();
    } finally {
      router.replace('/auth/sign-in');
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={pending}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-rule-strong bg-transparent px-4 py-2.5 text-sm font-medium text-ink-2 transition-colors hover:bg-white/[0.06] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-55"
    >
      <LogOut className="h-4 w-4" aria-hidden="true" />
      {pending ? 'Cerrando sesión…' : 'Cerrar sesión'}
    </button>
  );
}
