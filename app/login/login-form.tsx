'use client';

import { useActionState, useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  EnvelopeIcon,
  ExclamationCircleIcon,
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { authenticate } from '@/app/lib/actions/auth';

interface LoginFormProps {
  labels: {
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    keepSignedIn: string;
    showPassword: string;
    hidePassword: string;
    dismissError: string;
    invalidCredentialsDetail: string;
    submit: string;
    submitting: string;
  };
}

export default function LoginForm({ labels }: LoginFormProps) {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (errorMessage) {
      setDismissed(false);
    }
  }, [errorMessage]);

  return (
    <div className="flex flex-col gap-5">
      {errorMessage && !dismissed && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-[#DC2626] bg-[#FEE2E2] p-3 text-[#7F1D1D]"
        >
          <ExclamationCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#DC2626]" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold">{errorMessage}</p>
            <p className="mt-0.5 text-xs text-[#7F1D1D]/90">
              {labels.invalidCredentialsDetail}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={labels.dismissError}
            className="shrink-0 text-[#7F1D1D] transition-opacity hover:opacity-70"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#1C1410]">
            {labels.emailLabel}
          </span>
          <div className="relative flex items-center">
            <EnvelopeIcon className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-[#6B5B50]" />
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={labels.emailPlaceholder}
              className="w-full rounded-lg border border-[#E7DFD5] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1C1410] placeholder:text-[#8C7B70] transition-colors duration-150 focus:border-[#C25E28] focus:ring-1 focus:ring-[#C25E28] focus:outline-none"
            />
          </div>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#1C1410]">
            {labels.passwordLabel}
          </span>
          <div className="relative flex items-center">
            <LockClosedIcon className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-[#6B5B50]" />
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              autoComplete="current-password"
              placeholder={labels.passwordPlaceholder}
              className="w-full rounded-lg border border-[#E7DFD5] bg-white py-2.5 pr-10 pl-10 text-sm text-[#1C1410] placeholder:text-[#8C7B70] transition-colors duration-150 focus:border-[#C25E28] focus:ring-1 focus:ring-[#C25E28] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? labels.hidePassword : labels.showPassword
              }
              className="absolute right-3 text-[#6B5B50] transition-colors hover:text-[#1C1410]"
            >
              {showPassword ? (
                <EyeSlashIcon className="h-[18px] w-[18px]" />
              ) : (
                <EyeIcon className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              defaultChecked
              className="rounded border-[#E7DFD5] text-[#C25E28] focus:ring-[#C25E28]"
            />
            <span className="text-xs text-[#6B5B50]">{labels.keepSignedIn}</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="mt-1 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#C25E28] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-[#A84E1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C25E28] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{isPending ? labels.submitting : labels.submit}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
