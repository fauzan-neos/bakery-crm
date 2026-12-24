import { cookies } from 'next/headers';
import idDict from '@/dictionaries/id.json';
import enDict from '@/dictionaries/en.json';
import type { Locale } from '@/app/lib/definitions';

export type Dictionary = typeof idDict;

const dictionaries: Record<Locale, Dictionary> = {
  id: idDict,
  en: enDict,
};

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get('locale')?.value;
  return value === 'en' ? 'en' : 'id';
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  const resolvedLocale = locale ?? (await getLocale());
  return dictionaries[resolvedLocale] ?? dictionaries.id;
}
