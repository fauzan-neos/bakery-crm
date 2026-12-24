import { auth } from '@/auth';
import { getDictionary, getLocale } from '@/app/lib/utils/i18n';
import SideNav from '@/app/ui/dashboard/sidenav';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, session] = await Promise.all([getLocale(), auth()]);
  const dict = await getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] lg:flex-row">
      <SideNav
        locale={locale}
        appName={dict.common.appName}
        labels={dict.nav}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {session?.user && (
          <header className="flex items-center justify-end border-b border-[#E7DFD5] bg-white px-6 py-3">
            <div className="flex items-center gap-3">
              <div className="text-right leading-tight">
                <p className="text-sm font-semibold text-[#1C1410]">
                  {session.user.name}
                </p>
                <p className="text-xs text-[#6B5B50]">{session.user.email}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDECE2] text-sm font-bold text-[#7C330D]">
                {(session.user.name?.[0] ?? 'U').toUpperCase()}
              </div>
            </div>
          </header>
        )}

        <main className="mx-auto w-full max-w-7xl flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
