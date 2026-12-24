import Link from 'next/link';
import {
  ArrowRightIcon,
  ArrowTrendingUpIcon,
  BuildingStorefrontIcon,
  DocumentTextIcon,
  Squares2X2Icon,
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
      description: dict.dashboard.subtitleSuffix,
      icon: Squares2X2Icon,
      href: '/dashboard',
    },
    {
      title: dict.nav.invoices,
      description: dict.dashboard.latestInvoicesSubtitle,
      icon: DocumentTextIcon,
      href: '/dashboard/invoices',
    },
    {
      title: dict.nav.customers,
      description: dict.dashboard.totalCustomers,
      icon: UsersIcon,
      href: '/dashboard/customers',
    },
    {
      title: dict.nav.products,
      description: dict.nav.brandSubtitle,
      icon: BuildingStorefrontIcon,
      href: '/dashboard/products',
    },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FAF6F0]">
      {/* Full-Width Deep Espresso Top Bar */}
      <header className="w-full border-b border-[#2B201A] bg-[#1C1410]">
        <div className="flex w-full items-center justify-between px-6 py-4 lg:px-10">
          <BrandLogo
            name={dict.common.appName}
            subtitle={dict.nav.brandSubtitle}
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

      {/* Full-Width Hero & Bento Feature Workspace */}
      <main className="flex w-full flex-1 flex-col justify-between gap-10 px-6 py-10 lg:px-10 lg:py-14">
        {/* Split Hero Row */}
        <section className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-[#FDECE2] px-3.5 py-1 text-xs font-semibold text-[#7C330D]">
              {dict.auth.landingBadge}
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.08] font-bold tracking-tight text-balance text-[#1C1410] sm:text-5xl xl:text-6xl">
              {dict.auth.landingTitle}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#6B5B50] sm:text-lg">
              {dict.auth.landingSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={isLoggedIn ? '/dashboard' : '/login'}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#C25E28] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A84E1F]"
              >
                <span>
                  {isLoggedIn
                    ? dict.common.goToDashboard
                    : dict.auth.submit}
                </span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              {!isLoggedIn && (
                <Link
                  href="/dashboard"
                  className="inline-flex h-11 items-center rounded-lg border border-[#E7DFD5] bg-white px-6 text-sm font-semibold text-[#1C1410] transition-colors duration-150 hover:bg-[#F3EDE4]"
                >
                  {dict.common.goToDashboard}
                </Link>
              )}
            </div>
          </div>

          {/* Right Editorial Dark-Roast Operations Preview Card */}
          <div className="relative overflow-hidden rounded-2xl border border-[#2B201A] bg-[#1C1410] p-7 text-[#FAF6F0] lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 85% 15%, rgba(194, 94, 40, 0.35), transparent 55%)',
              }}
            />

            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-[#D6C8BD]">
                    {dict.nav.backofficeTitle}
                  </span>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#FAF6F0]">
                    {dict.dashboard.title}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C25E28]/20 text-[#FDECE2]">
                  <ArrowTrendingUpIcon className="h-5 w-5" />
                </span>
              </div>

              {/* Decorative Sparkline */}
              <div className="rounded-xl border border-[#2B201A] bg-[#2B201A]/70 p-4">
                <div className="mb-2 flex items-center justify-between text-xs text-[#D6C8BD]">
                  <span>{dict.dashboard.collected}</span>
                  <span className="rounded-full bg-[#E3F1E8] px-2 py-0.5 font-semibold text-[#1E4D35]">
                    IDR
                  </span>
                </div>
                <svg
                  viewBox="0 0 360 72"
                  className="h-16 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="landingSparkGrad"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#C25E28"
                        stopOpacity="0.35"
                      />
                      <stop
                        offset="100%"
                        stopColor="#C25E28"
                        stopOpacity="0.0"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 58 C 40 54, 65 42, 100 44 C 135 46, 165 26, 200 30 C 235 34, 270 16, 310 18 C 330 19, 345 10, 360 8 L 360 72 L 0 72 Z"
                    fill="url(#landingSparkGrad)"
                  />
                  <path
                    d="M 0 58 C 40 54, 65 42, 100 44 C 135 46, 165 26, 200 30 C 235 34, 270 16, 310 18 C 330 19, 345 10, 360 8"
                    fill="none"
                    stroke="#C25E28"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="360" cy="8" r="3.5" fill="#FDECE2" />
                </svg>
              </div>

              <div className="space-y-2 border-t border-[#2B201A] pt-4">
                <blockquote className="text-sm leading-relaxed text-[#FAF6F0]/90">
                  {dict.auth.editorialQuote}
                </blockquote>
                <p className="text-xs text-[#D6C8BD]">
                  {dict.auth.editorialAuthor}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width 4-Column Module Strip */}
        <section className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#E7DFD5] bg-white p-6 transition-colors duration-150 hover:border-[#C25E28]/50 hover:bg-[#FFFDF9]"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDECE2] text-[#C25E28]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#1C1410]">
                    {feature.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#6B5B50]">
                    {feature.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7C330D] transition-transform duration-150 group-hover:translate-x-0.5">
                  <span>{dict.common.goToDashboard}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
}
