import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';

export type Pillar = CollectionEntry<'services'>['data']['pillar'];

export const pillars: Record<Pillar, Record<Locale, string>> = {
  strategy: { en: 'Strategy', fr: 'Stratégie' },
  finance: { en: 'Finance & execution', fr: 'Finance et exécution' },
  entrepreneurs: { en: 'Entrepreneurs & public sector', fr: 'Entrepreneurs et secteur public' },
};

export function serviceSlug(entry: CollectionEntry<'services'>) {
  return entry.id.split('/')[1];
}

export async function getServices(locale: Locale) {
  const entries = await getCollection('services', (e) => e.id.startsWith(`${locale}/`));
  return entries.sort((a, b) => a.data.order - b.data.order);
}
