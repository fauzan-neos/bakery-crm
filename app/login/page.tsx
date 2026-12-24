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
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6F0] px-4 py-10">
      <div className="mb-6 flex w-full max-w-md items-center justify-between">
        <Link href="/">
          <BrandLogo name={dict.common.appName} size="md" />
        </Link>
        <LangSwitcher currentLocale={locale} ariaLabel={dict.nav.language} />
      </div>

      <section className="w-full max-w-md rounded-2xl border border-[#E7DFD5] bg-white p-6 sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#1C1410]">
            {dict.auth.loginTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#6B5B50]">
            {dict.auth.loginSubtitle}
          </p>
        </div>

        <LoginForm
          labels={{
            emailLabel: dict.auth.emailLabel,
            emailPlaceholder: dict.auth.emailPlaceholder,
            passwordLabel: dict.auth.passwordLabel,
            passwordPlaceholder: dict.auth.passwordPlaceholder,
            submit: dict.auth.submit,
            submitting: dict.auth.submitting,
          }}
        />
      </section>
    </main>
  );
}
