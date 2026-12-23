'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

interface SearchProps {
  placeholder: string;
  ariaLabel?: string;
  paramName?: string;
}

export default function Search({
  placeholder,
  ariaLabel,
  paramName = 'query',
}: SearchProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (term.trim()) {
      params.set(paramName, term.trim());
    } else {
      params.delete(paramName);
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <div className="relative flex flex-1 shrink-0">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7B70]"
      >
        <circle cx="9" cy="9" r="6" />
        <path d="m14 14 4 4" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        aria-label={ariaLabel ?? placeholder}
        placeholder={placeholder}
        defaultValue={searchParams.get(paramName)?.toString() ?? ''}
        onChange={(e) => handleSearch(e.target.value)}
        className="block w-full rounded-lg border border-[#E7DFD5] bg-white py-2 pl-9 pr-3 text-sm text-[#1C1410] placeholder:text-[#8C7B70] focus:border-[#C25E28] focus:outline-none focus:ring-1 focus:ring-[#C25E28]"
      />
    </div>
  );
}
