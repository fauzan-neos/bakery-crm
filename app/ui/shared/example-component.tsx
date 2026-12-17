/**
 * TEMPLATE COMPONENT — Contoh standar penulisan komponen Bakery CRM
 *
 * Aturan penamaan & folder:
 * - Nama file: kebab-case (contoh: status-badge.tsx, image-upload.tsx)
 * - Nama komponen: PascalCase | fungsi/variabel: camelCase
 * - Global/reusable -> app/ui/shared/ | Khusus fitur -> app/ui/<modul>/
 * - Query DB -> app/lib/data/<modul>.ts | Server Actions -> app/lib/actions/<modul>.ts
 * - Hindari teks hardcode di komponen global: terima label lewat props agar mendukung ID/EN.
 */

import clsx from 'clsx';

export type ExampleBadgeVariant = 'default' | 'success' | 'warning' | 'danger';

interface ExampleComponentProps {
  label: string;
  variant?: ExampleBadgeVariant;
  className?: string;
}

const variantStyles: Record<ExampleBadgeVariant, string> = {
  default: 'bg-gray-100 text-gray-700',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
};

export default function ExampleComponent({
  label,
  variant = 'default',
  className,
}: ExampleComponentProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        variantStyles[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}
