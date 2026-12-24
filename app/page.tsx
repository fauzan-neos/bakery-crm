import Link from 'next/link';
import {
  ArrowRightIcon,
  ChartBarIcon,
  CubeIcon,
  DocumentTextIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
import { auth } from '@/auth';
import { getDictionary, getLocale } from '@/app/lib/utils/i18n';
import BrandLogo from '@/app/ui/shared/brand-logo';
import LangSwitcher from '@/app/ui/shared/lang-switcher';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [locale, session] = await Promise.all([getLocale(), auth()]);
  const dict = await getDictionary(locale);
  const isLoggedIn = Boolean(session?.user);

  const features = [
    {
      title: dict.nav.dashboard,
      description: dict.dashboard.subtitle,
      icon: ChartBarIcon,
    },
    {
      title: dict.nav.customers,
      description: dict.dashboard.totalCustomers,
      icon: UsersIcon,
    },
    {
      title: dict.nav.products,
      description: dict.common.appName,
      icon: CubeIcon,
    },
    {
      title: dict.nav.invoices,
      description: dict.dashboard.latestInvoicesSubtitle,
      icon: DocumentTextIcon,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0]">
      <header className="border-b border-[#2B201A] bg-[#1C1410]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <BrandLogo
            name={dict.common.appName}
            subtitle={dict.auth.landingBadge}
            dark
          />
          <div className="flex items-center gap-3">
            <LangSwitcher
              currentLocale={locale}
              ariaLabel={dict.nav.language}
              dark
            />
            <Link
              href={isLoggedIn ? '/dashboard' : '/login'}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C25E28] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A84E1F]"
            >
              <span>
                {isLoggedIn ? dict.common.goToDashboard : dict.common.goToLogin}
              </span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-16">
        <div className="max-w-3xl space-y-6">
          <span className="inline-flex items-center rounded-full bg-[#FDECE2] px-3 py-1 text-xs font-semibold text-[#7C330D]">
            {dict.auth.landingBadge}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[#1C1410] sm:text-5xl sm:leading-tight">
            {dict.auth.landingTitle}
          </h1>
          <p className="text-base leading-relaxed text-[#6B5B50] sm:text-lg">
            {dict.auth.landingSubtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={isLoggedIn ? '/dashboard' : '/login'}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#C25E28] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A84E1F]"
            >
              <span>
                {isLoggedIn ? dict.common.goToDashboard : dict.common.goToLogin}
              </span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            {!isLoggedIn && (
              <Link
                href="/dashboard"
                className="inline-flex h-11 items-center rounded-lg border border-[#E7DFD5] bg-white px-5 text-sm font-semibold text-[#1C1410] transition-colors duration-150 hover:bg-[#F3EDE4]"
              >
                {dict.common.goToDashboard}
              </Link>
            )}
          </div>
        </div>

        <section className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-[#E7DFD5] bg-white p-5"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDECE2] text-[#C25E28]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-semibold text-[#1C1410]">
                  {feature.title}
                </h2>
                <p className="mt-1 text-sm text-[#6B5B50]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
