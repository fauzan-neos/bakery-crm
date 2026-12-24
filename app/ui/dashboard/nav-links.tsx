'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  CubeIcon,
  DocumentDuplicateIcon,
  HomeIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

interface NavLinksProps {
  labels: {
    dashboard: string;
    invoices: string;
    customers: string;
    products: string;
  };
}

export default function NavLinks({ labels }: NavLinksProps) {
  const pathname = usePathname();

  const links = [
    { name: labels.dashboard, href: '/dashboard', icon: HomeIcon },
    {
      name: labels.invoices,
      href: '/dashboard/invoices',
      icon: DocumentDuplicateIcon,
    },
    { name: labels.customers, href: '/dashboard/customers', icon: UsersIcon },
    { name: labels.products, href: '/dashboard/products', icon: CubeIcon },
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
            className={clsx(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ease-out',
              isActive
                ? 'bg-[#C25E28] text-white'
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
