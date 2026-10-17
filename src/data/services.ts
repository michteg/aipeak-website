import type { Locale } from '../i18n/ui';

export type Pillar = 'strategy' | 'finance' | 'entrepreneurs';

export interface Service {
  slug: string;
  /** Slug used on the former Framer site, kept for 301 redirects. */
  legacySlug: string;
  pillar: Pillar;
  title: Record<Locale, string>;
}

export const pillars: Record<Pillar, Record<Locale, string>> = {
  strategy: { en: 'Strategy', fr: 'Stratégie' },
  finance: { en: 'Finance & execution', fr: 'Finance et exécution' },
  entrepreneurs: { en: 'Entrepreneurs & public sector', fr: 'Entrepreneurs et secteur public' },
};

export const services: Service[] = [
  {
    slug: 'business-strategy',
    legacySlug: 'business-strategy-01',
    pillar: 'strategy',
    title: { en: 'Business Strategy', fr: 'Stratégie d’entreprise' },
  },
  {
    slug: 'global-business-strategy',
    legacySlug: 'global-business-strategy-08',
    pillar: 'strategy',
    title: { en: 'Global Business Strategy', fr: 'Stratégie internationale' },
  },
  {
    slug: 'growth-planner',
    legacySlug: 'growth-planner-04',
    pillar: 'strategy',
    title: { en: 'Growth Planner', fr: 'Planification de la croissance' },
  },
  {
    slug: 'finance-management',
    legacySlug: 'finance-management-02',
    pillar: 'finance',
    title: { en: 'Finance Management', fr: 'Gestion financière' },
  },
  {
    slug: 'project-management',
    legacySlug: 'project-management-05',
    pillar: 'finance',
    title: { en: 'Project Management', fr: 'Gestion de projet' },
  },
  {
    slug: 'small-business',
    legacySlug: 'small-business-03',
    pillar: 'entrepreneurs',
    title: { en: 'Small Business', fr: 'Petites entreprises' },
  },
  {
    slug: 'entrepreneur-growth-support',
    legacySlug: 'entrepreneur-growth-support-06',
    pillar: 'entrepreneurs',
    title: { en: 'Entrepreneur Growth Support', fr: 'Accompagnement des entrepreneurs' },
  },
  {
    slug: 'government-project-consultation',
    legacySlug: 'government-project-consultation-07',
    pillar: 'entrepreneurs',
    title: { en: 'Government Project Consultation', fr: 'Conseil aux projets publics' },
  },
];
