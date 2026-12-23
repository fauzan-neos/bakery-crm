'use client';

import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

export type Locale = 'id' | 'en';

interface LangSwitcherProps {
  currentLocale: Locale;
  ariaLabel?: string;
  dark?: boolean;
}

export default function LangSwitcher({
  currentLocale,
  ariaLabel = 'Language',
  dark = false,
}: LangSwitcherProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const setLocale = (nextLocale: Locale) => {
    if (nextLocale === currentLocale) return;
    document.cookie = `locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={clsx(
        'inline-flex items-center rounded-lg p-0.5 text-xs font-semibold',
        dark ? 'bg-[#2B201A]' : 'border border-[#E7DFD5] bg-[#F3EDE4]',
      )}
    >
      {(['id', 'en'] as const).map((locale) => (
        <button
          key={locale}
          type="button"
          disabled={isPending}
          onClick={() => setLocale(locale)}
          aria-pressed={currentLocale === locale}
          className={clsx(
            'rounded-md px-2.5 py-1 uppercase transition-colors duration-150',
            currentLocale === locale
              ? 'bg-[#C25E28] text-white'
              : dark
                ? 'text-[#D6C8BD] hover:text-[#FAF6F0]'
                : 'text-[#6B5B50] hover:text-[#1C1410]',
          )}
        >
          {locale}
        </button>
      ))}
    </div>
  );
}
