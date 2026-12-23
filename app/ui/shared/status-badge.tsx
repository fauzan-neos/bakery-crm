import clsx from 'clsx';

export type StatusBadgeVariant =
  | 'default'
  | 'success'
  | 'warning'
  | 'danger'
  | 'retail'
  | 'reseller'
  | 'b2b';

interface StatusBadgeProps {
  label: string;
  variant?: StatusBadgeVariant;
  className?: string;
}

const variantStyles: Record<StatusBadgeVariant, string> = {
  default: 'bg-[#F3EDE4] text-[#2B201A]',
  success: 'bg-[#E3F1E8] text-[#1E4D35]',
  warning: 'bg-[#FEF3C7] text-[#78350F]',
  danger: 'bg-[#FEE2E2] text-[#7F1D1D]',
  retail: 'bg-[#F1EDE8] text-[#4A3F37]',
  reseller: 'bg-[#E8EAF6] text-[#283593]',
  b2b: 'bg-[#FCE8E6] text-[#8C2D19]',
};

export default function StatusBadge({
  label,
  variant = 'default',
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variantStyles[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}
