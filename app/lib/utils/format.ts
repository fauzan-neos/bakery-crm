import type { Locale } from '@/app/lib/definitions';

type IntlLocale = Locale | 'id-ID' | 'en-US';

function resolveIntlLocale(locale: IntlLocale = 'id'): 'id-ID' | 'en-US' {
  return locale === 'en' || locale === 'en-US' ? 'en-US' : 'id-ID';
}

/**
 * Format nominal rupiah (INT tanpa desimal).
 * Sesuai RULES.md: mata uang selalu IDR; perubahan bahasa hanya mengubah format angka.
 */
export function formatCurrency(amount: number, locale: IntlLocale = 'id'): string {
  return new Intl.NumberFormat(resolveIntlLocale(locale), {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateToLocal(
  dateStr: string | Date,
  locale: IntlLocale = 'id',
): string {
  const date = typeof dateStr === 'string' ? new Date(dateStr) : dateStr;
  if (Number.isNaN(date.getTime())) {
    return typeof dateStr === 'string' ? dateStr : '';
  }

  return new Intl.DateTimeFormat(resolveIntlLocale(locale), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function generatePagination(
  currentPage: number,
  totalPages: number,
): (number | '...')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages - 1, totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    '...',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    '...',
    totalPages,
  ];
}
