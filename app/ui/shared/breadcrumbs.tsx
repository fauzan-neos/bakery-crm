import clsx from 'clsx';
import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href: string;
  active?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  ariaLabel?: string;
}

export default function Breadcrumbs({
  items,
  ariaLabel = 'Breadcrumb',
}: BreadcrumbsProps) {
  return (
    <nav aria-label={ariaLabel} className="mb-4">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-[#8C7B70]">
                /
              </span>
            )}
            <Link
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={clsx(
                'transition-colors duration-150',
                item.active
                  ? 'font-semibold text-[#1C1410]'
                  : 'text-[#6B5B50] hover:text-[#C25E28]',
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
