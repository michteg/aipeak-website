import { defaultLocale, locales, pageSlugs, ui, type Locale, type PageId, type UiKey } from './ui';

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function useTranslations(locale: Locale) {
  return (key: UiKey) => ui[locale][key] ?? ui[defaultLocale][key];
}

/** Absolute path of a page in a given locale, always with a trailing slash. */
export function pagePath(locale: Locale, page: PageId, sub?: string) {
  const slug = pageSlugs[page][locale];
  const parts = [locale, slug, sub].filter(Boolean);
  return `/${parts.join('/')}/`;
}

export function alternatesFor(page: PageId, sub?: string): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, pagePath(l, page, sub)])) as Record<
    Locale,
    string
  >;
}
