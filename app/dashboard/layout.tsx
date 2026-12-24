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

  const user = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        role: (session.user as { role?: string }).role ?? null,
      }
    : null;

  return (
    <SideNav
      locale={locale}
      appName={dict.common.appName}
      labels={dict.nav}
      user={user}
    >
      {children}
    </SideNav>
  );
}
