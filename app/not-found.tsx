import Link from 'next/link';
import { FaceFrownIcon } from '@heroicons/react/24/outline';
import { getDictionary, getLocale } from '@/app/lib/utils/i18n';

export default async function GlobalNotFound() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF6F0] p-6">
      <div className="w-full max-w-md rounded-2xl border border-[#E7DFD5] bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FDECE2] text-[#C25E28]">
          <FaceFrownIcon className="h-6 w-6" />
        </div>
        <p className="font-mono text-xs font-semibold tracking-wider text-[#8C7B70] uppercase">
          404
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#1C1410]">
          {dict.errors.notFoundTitle}
        </h1>
        <p className="mt-2 text-sm text-[#6B5B50]">{dict.errors.notFoundDesc}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#C25E28] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A84E1F]"
          >
            {dict.errors.backToDashboard}
          </Link>
        </div>
      </div>
    </main>
  );
}
