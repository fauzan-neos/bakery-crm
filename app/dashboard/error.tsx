'use client';

import { useEffect, useState } from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import idDict from '@/dictionaries/id.json';
import enDict from '@/dictionaries/en.json';
import Button from '@/app/ui/shared/button';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isEn, setIsEn] = useState(false);

  useEffect(() => {
    console.error('Dashboard Error:', error);
    setIsEn(document.cookie.includes('locale=en'));
  }, [error]);

  const labels = isEn ? enDict.errors : idDict.errors;

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#E7DFD5] bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FEE2E2] text-[#DC2626]">
          <ExclamationTriangleIcon className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-[#1C1410]">
          {labels.somethingWentWrong}
        </h2>
        <p className="mt-2 text-sm text-[#6B5B50]">
          {labels.somethingWentWrongDesc}
        </p>
        <div className="mt-6">
          <Button onClick={() => reset()}>{labels.tryAgain}</Button>
        </div>
      </div>
    </div>
  );
}
