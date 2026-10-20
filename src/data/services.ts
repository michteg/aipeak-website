import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';

export type Pillar = CollectionEntry<'services'>['data']['pillar'];

/** The five pillars of an engagement, in climbing order; every service belongs to one. */
export const pillars: Record<Pillar, Record<Locale, string>> = {
  diagnosis: { en: 'Diagnosis', fr: 'Diagnostic' },
  strategy: { en: 'Strategy', fr: 'Stratégie' },
  financing: { en: 'Financing', fr: 'Financement' },
  execution: { en: 'Execution', fr: 'Mise en œuvre' },
  success: { en: 'Success', fr: 'Réussite' },
};

export function serviceSlug(entry: CollectionEntry<'services'>) {
  return entry.id.split('/')[1];
}

export async function getServices(locale: Locale) {
  const entries = await getCollection('services', (e) => e.id.startsWith(`${locale}/`));
  return entries.sort((a, b) => a.data.order - b.data.order);
}
