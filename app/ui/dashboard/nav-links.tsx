'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BuildingStorefrontIcon,
  DocumentTextIcon,
  Squares2X2Icon,
  UsersIcon,
} from '@heroicons/react/24/outline';

interface NavLinksProps {
  labels: {
    dashboard: string;
    invoices: string;
    customers: string;
    products: string;
  };
  onNavigate?: () => void;
}

export default function NavLinks({ labels, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  const links = [
    { name: labels.dashboard, href: '/dashboard', icon: Squares2X2Icon },
    {
      name: labels.invoices,
      href: '/dashboard/invoices',
      icon: DocumentTextIcon,
    },
    { name: labels.customers, href: '/dashboard/customers', icon: UsersIcon },
    {
      name: labels.products,
      href: '/dashboard/products',
      icon: BuildingStorefrontIcon,
    },
  ];

  return (
    <>
      {links.map((link) => {
        const Icon = link.icon;
        const isActive =
          link.href === '/dashboard'
            ? pathname === '/dashboard'
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            className={clsx(
              'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors duration-150 ease-out',
              isActive
                ? 'border-l-2 border-[#C25E28] bg-[#2B201A] text-[#FAF6F0]'
                : 'text-[#D6C8BD] hover:bg-[#2B201A] hover:text-[#FAF6F0]',
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="truncate">{link.name}</span>
          </Link>
        );
      })}
    </>
  );
}
