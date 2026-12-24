import Link from 'next/link';
import { getDictionary, getLocale } from '@/app/lib/utils/i18n';
import BrandLogo from '@/app/ui/shared/brand-logo';
import LangSwitcher from '@/app/ui/shared/lang-switcher';
import LoginForm from './login-form';

export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left Editorial Dark-Roast Panel */}
      <section className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-[#1C1410] p-8 text-[#FAF6F0] lg:min-h-screen lg:p-10">
        {/* Warm editorial ambient gradient backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 24%, rgba(194, 94, 40, 0.34), transparent 52%), radial-gradient(circle at 78% 72%, rgba(214, 158, 96, 0.18), transparent 48%), linear-gradient(180deg, rgba(28, 20, 16, 0.35) 0%, rgba(28, 20, 16, 0.92) 100%)',
          }}
        />

        {/* Top Brand Mark */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link href="/" className="focus:outline-none">
            <BrandLogo
              name={dict.common.appName}
              subtitle={dict.auth.brandLocation}
              size="md"
              dark
            />
          </Link>
          <div className="lg:hidden">
            <LangSwitcher
              currentLocale={locale}
              ariaLabel={dict.nav.language}
              dark
            />
          </div>
        </div>

        {/* Bottom Editorial Quote */}
        <div className="relative z-10 max-w-md space-y-3 pt-10">
          <blockquote className="font-[family-name:var(--font-display)] text-2xl leading-snug font-bold tracking-tight text-balance text-[#FAF6F0]">
            {dict.auth.editorialQuote}
          </blockquote>
          <p className="text-sm text-[#D6C8BD]">{dict.auth.editorialAuthor}</p>
        </div>
      </section>

      {/* Right Clean Login Form Panel */}
      <section className="relative flex flex-col items-center justify-center bg-[#FAF6F0] px-6 py-12">
        <div className="absolute top-6 right-6 hidden lg:block">
          <LangSwitcher currentLocale={locale} ariaLabel={dict.nav.language} />
        </div>

        <div className="flex w-full max-w-[420px] flex-col gap-6 rounded-2xl border border-[#E7DFD5] bg-white p-8">
          <div className="space-y-1">
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#1C1410]">
              {dict.auth.loginTitle}
            </h1>
            <p className="text-sm text-[#6B5B50]">{dict.auth.loginSubtitle}</p>
          </div>

          <LoginForm
            labels={{
              emailLabel: dict.auth.emailLabel,
              emailPlaceholder: dict.auth.emailPlaceholder,
              passwordLabel: dict.auth.passwordLabel,
              passwordPlaceholder: dict.auth.passwordPlaceholder,
              keepSignedIn: dict.auth.keepSignedIn,
              showPassword: dict.auth.showPassword,
              hidePassword: dict.auth.hidePassword,
              dismissError: dict.auth.dismissError,
              invalidCredentialsDetail: dict.auth.invalidCredentialsDetail,
              submit: dict.auth.submit,
              submitting: dict.auth.submitting,
            }}
          />
        </div>
      </section>
    </main>
  );
}
