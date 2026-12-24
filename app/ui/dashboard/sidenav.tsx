'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRightStartOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { handleSignOut } from '@/app/lib/actions/auth';
import type { Locale } from '@/app/lib/definitions';
import BrandLogo from '@/app/ui/shared/brand-logo';
import LangSwitcher from '@/app/ui/shared/lang-switcher';
import NavLinks from './nav-links';

interface SideNavProps {
  locale: Locale;
  appName: string;
  labels: {
    dashboard: string;
    invoices: string;
    customers: string;
    products: string;
    logout: string;
    language: string;
    brandSubtitle: string;
    backofficeTitle: string;
    openMenu: string;
    closeMenu: string;
  };
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string | null;
  } | null;
  children: React.ReactNode;
}

function getInitials(name?: string | null, email?: string | null): string {
  const source = name?.trim() || email?.trim() || 'U';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export default function SideNav({
  locale,
  appName,
  labels,
  user,
  children,
}: SideNavProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const initials = getInitials(user?.name, user?.email);
  const roleLabel =
    user?.role === 'admin' ? 'Admin' : user?.role ? 'Staff' : user?.email ?? '';

  return (
    <div className="flex min-h-screen bg-[#FAF6F0]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-[#1C1410]/50 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Deep Espresso Left Sidebar */}
      <aside
        className={clsx(
          'fixed inset-y-0 left-0 z-40 flex w-[240px] shrink-0 flex-col justify-between bg-[#1C1410] p-4 text-[#FAF6F0] transition-transform duration-200 ease-out lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between px-2 pt-1">
            <Link
              href="/dashboard"
              onClick={() => setSidebarOpen(false)}
              className="focus:outline-none"
            >
              <BrandLogo
                name={appName}
                subtitle={labels.brandSubtitle}
                size="md"
                dark
              />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label={labels.closeMenu}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#D6C8BD] hover:bg-[#2B201A] lg:hidden"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Primary Navigation" className="flex flex-col gap-1">
            <NavLinks
              labels={{
                dashboard: labels.dashboard,
                invoices: labels.invoices,
                customers: labels.customers,
                products: labels.products,
              }}
              onNavigate={() => setSidebarOpen(false)}
            />
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#2B201A] pt-4">
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-xs text-[#D6C8BD]">{labels.language}</span>
            <LangSwitcher
              currentLocale={locale}
              ariaLabel={labels.language}
              dark
            />
          </div>

          <form action={handleSignOut}>
            <button
              type="submit"
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#D6C8BD] transition-colors duration-150 ease-out hover:bg-[#2B201A] hover:text-[#FAF6F0]"
            >
              <ArrowRightStartOnRectangleIcon className="h-5 w-5 shrink-0" />
              <span>{labels.logout}</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Slim Sticky Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#E7DFD5] bg-white px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label={labels.openMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7DFD5] text-[#1C1410] hover:bg-[#F3EDE4] lg:hidden"
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
            <span className="hidden text-xs font-semibold text-[#6B5B50] sm:inline">
              {labels.backofficeTitle}
            </span>
          </div>

          {user && (
            <div className="flex items-center gap-2.5">
              <div className="hidden flex-col items-end sm:flex">
                <span className="text-xs leading-tight font-semibold text-[#1C1410]">
                  {user.name ?? user.email}
                </span>
                <span className="text-xs text-[#6B5B50]">{roleLabel}</span>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDECE2] text-xs font-semibold text-[#7C330D]">
                {initials}
              </div>
            </div>
          )}
        </header>

        {/* Main Bento Workspace */}
        <main className="flex w-full flex-1 flex-col px-6 py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
