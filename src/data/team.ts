import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';
import michaud from '../assets/images/team/michaud-tegera.webp';
import jean from '../assets/images/team/jean-kayire.webp';
import sebastien from '../assets/images/team/sebastien-clair.webp';
import sibel from '../assets/images/team/sibel-stephane.webp';

export interface Member {
  name: string;
  role: Record<Locale, string>;
  photo: ImageMetadata;
}

// Roles as published on the former site; Sibel STEPHANE's role confirmed by Michaud.
export const team: Member[] = [
  { name: 'Michaud TEGERA', role: { en: 'CEO & Coach', fr: 'PDG et coach' }, photo: michaud },
  { name: 'Jean KAYIRE', role: { en: 'Business coach', fr: 'Coach en affaires' }, photo: jean },
  {
    name: 'Sébastien CLAIR',
    role: { en: 'Certified life coach', fr: 'Coach de vie certifié' },
    photo: sebastien,
  },
  {
    name: 'Sibel STEPHANE',
    role: { en: 'Certified life coach', fr: 'Coach de vie certifiée' },
    photo: sibel,
  },
];
