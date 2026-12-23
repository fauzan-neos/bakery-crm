import clsx from 'clsx';
import Image from 'next/image';

interface BrandLogoProps {
  name?: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
  showText?: boolean;
  className?: string;
}

const iconSizes = {
  sm: 28,
  md: 36,
  lg: 44,
};

export default function BrandLogo({
  name = 'Bakery CRM',
  subtitle,
  size = 'md',
  dark = false,
  showText = true,
  className,
}: BrandLogoProps) {
  const px = iconSizes[size];

  return (
    <div className={clsx('inline-flex items-center gap-2.5', className)}>
      <Image
        src="/logo/bakery-crm-logo.svg"
        alt={name}
        width={px}
        height={px}
        priority
        className="shrink-0"
      />
      {showText && (
        <div className="leading-tight">
          <span
            className={clsx(
              'block font-bold tracking-tight',
              size === 'lg' ? 'text-lg' : size === 'sm' ? 'text-sm' : 'text-base',
              dark ? 'text-[#FAF6F0]' : 'text-[#1C1410]',
            )}
          >
            {name}
          </span>
          {subtitle && (
            <span
              className={clsx(
                'block text-[11px] font-medium',
                dark ? 'text-[#D6C8BD]' : 'text-[#6B5B50]',
              )}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
