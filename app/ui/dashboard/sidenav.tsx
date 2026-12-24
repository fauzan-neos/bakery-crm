import Link from 'next/link';
import { ArrowRightStartOnRectangleIcon } from '@heroicons/react/24/outline';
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
  };
}

export default function SideNav({ locale, appName, labels }: SideNavProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col bg-[#1C1410] text-[#FAF6F0] lg:min-h-screen lg:w-60">
      <div className="flex items-center justify-between border-b border-[#2B201A] px-4 py-4 lg:px-5 lg:py-5">
        <Link href="/dashboard" className="focus:outline-none">
          <BrandLogo name={appName} size="md" dark />
        </Link>
        <div className="lg:hidden">
          <LangSwitcher
            currentLocale={locale}
            ariaLabel={labels.language}
            dark
          />
        </div>
      </div>

      <nav
        aria-label="Sidebar"
        className="flex flex-1 gap-1 overflow-x-auto px-3 py-3 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:py-5"
      >
        <NavLinks
          labels={{
            dashboard: labels.dashboard,
            invoices: labels.invoices,
            customers: labels.customers,
            products: labels.products,
          }}
        />
      </nav>

      <div className="flex items-center justify-between gap-3 border-t border-[#2B201A] px-4 py-3 lg:flex-col lg:items-stretch lg:py-4">
        <div className="hidden items-center justify-between lg:flex">
          <span className="text-xs font-medium text-[#D6C8BD]">
            {labels.language}
          </span>
          <LangSwitcher
            currentLocale={locale}
            ariaLabel={labels.language}
            dark
          />
        </div>

        <form action={handleSignOut}>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#D6C8BD] transition-colors duration-150 ease-out hover:bg-[#2B201A] hover:text-[#FAF6F0] lg:justify-start"
          >
            <ArrowRightStartOnRectangleIcon className="h-5 w-5 shrink-0" />
            <span>{labels.logout}</span>
          </button>
        </form>
      </div>
    </aside>
  );
}
