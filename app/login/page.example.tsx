/**
 * TEMPLATE LOGIN PAGE — Contoh form auth dengan useActionState & error handling.
 * Rename ke page.tsx saat modul auth mulai dikerjakan.
 */

'use client';

import { useActionState } from 'react';

type AuthAction = (
  prevState: string | undefined,
  formData: FormData,
) => Promise<string | undefined>;

// Ganti placeholderAction dengan authenticate dari '@/app/lib/actions/auth'
const placeholderAction: AuthAction = async () => undefined;

export default function LoginPageExample() {
  const [errorMessage, formAction, isPending] = useActionState(
    placeholderAction,
    undefined,
  );

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form
        action={formAction}
        className="w-full max-w-md space-y-4 rounded-2xl border bg-white p-6 shadow-sm"
      >
        <h1 className="text-xl font-semibold">Login Bakery CRM</h1>
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="w-full rounded-lg border px-3 py-2 text-sm"
        />
        <input
          name="password"
          type="password"
          required
          minLength={6}
          placeholder="Password"
          className="w-full rounded-lg border px-3 py-2 text-sm"
        />
        {errorMessage && (
          <p className="text-sm text-red-600" role="alert">
            {errorMessage}
          </p>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-amber-700 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {isPending ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
    </main>
  );
}
