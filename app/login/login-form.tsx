'use client';

import { useActionState } from 'react';
import {
  AtSymbolIcon,
  ExclamationCircleIcon,
  KeyIcon,
} from '@heroicons/react/24/outline';
import { authenticate } from '@/app/lib/actions/auth';
import Button from '@/app/ui/shared/button';

interface LoginFormProps {
  labels: {
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submit: string;
    submitting: string;
  };
}

export default function LoginForm({ labels }: LoginFormProps) {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-xs font-semibold text-[#2B201A]"
        >
          {labels.emailLabel}
        </label>
        <div className="relative">
          <AtSymbolIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C7B70]" />
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={labels.emailPlaceholder}
            className="block w-full rounded-lg border border-[#E7DFD5] bg-white py-2.5 pr-3 pl-9 text-sm text-[#1C1410] placeholder:text-[#8C7B70] focus:border-[#C25E28] focus:ring-[#C25E28]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-xs font-semibold text-[#2B201A]"
        >
          {labels.passwordLabel}
        </label>
        <div className="relative">
          <KeyIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C7B70]" />
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="current-password"
            placeholder={labels.passwordPlaceholder}
            className="block w-full rounded-lg border border-[#E7DFD5] bg-white py-2.5 pr-3 pl-9 text-sm text-[#1C1410] placeholder:text-[#8C7B70] focus:border-[#C25E28] focus:ring-[#C25E28]"
          />
        </div>
      </div>

      {errorMessage && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2 rounded-lg border border-[#FEE2E2] bg-[#FEE2E2] px-3 py-2.5 text-xs font-medium text-[#7F1D1D]"
        >
          <ExclamationCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
          <span>{errorMessage}</span>
        </div>
      )}

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? labels.submitting : labels.submit}
      </Button>
    </form>
  );
}
