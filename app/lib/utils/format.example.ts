/**
 * TEMPLATE UTILITY — Fungsi murni tanpa akses DB atau React state.
 * Salin/rename ke app/lib/utils/format.ts dan tambahkan helper lain sesuai kebutuhan.
 */

export function formatCurrency(amount: number, locale: 'id-ID' | 'en-US' = 'id-ID') {
  const currency = locale === 'id-ID' ? 'IDR' : 'USD';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'IDR' ? 0 : 2,
  }).format(amount);
}

export function formatDateToLocal(dateStr: string, locale: 'id-ID' | 'en-US' = 'id-ID') {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr));
}

export function generatePagination(currentPage: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages - 1, totalPages];
  }
  if (currentPage >= totalPages - 2) {
    return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
}
