export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = { en: 'English', fr: 'Français' };

/** Localized slugs for top-level pages. The key is the internal page id. */
export const pageSlugs = {
  home: { en: '', fr: '' },
  services: { en: 'services', fr: 'services' },
  about: { en: 'about', fr: 'a-propos' },
  contact: { en: 'contact', fr: 'contact' },
  legal: { en: 'legal-notice', fr: 'mentions-legales' },
  privacy: { en: 'privacy', fr: 'confidentialite' },
  terms: { en: 'terms', fr: 'cgv' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageId = keyof typeof pageSlugs;

export const ui = {
  en: {
    'meta.title': 'AiPeak · Business & financial consulting',
    'meta.description':
      'AiPeak offers tailored business and financial consulting, focusing on investment opportunities and strategic growth for entrepreneurs and enterprises.',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close menu',
    'nav.language': 'Language',
    'cta.book': 'Get a free consultation',
    'cta.services': 'Explore our services',
    skip: 'Skip to content',
    'placeholder.title': 'Page under construction',
    'placeholder.body':
      'This page is part of the AiPeak website redesign and will be available soon.',
    'footer.tagline':
      'AiPeak is dedicated to guiding businesses towards achieving their strategic and financial goals. Our advisory services are built on innovation, expert insights and a commitment to entrepreneurial success.',
    'footer.company': 'Company',
    'footer.legal': 'Legal',
    'footer.office': 'Office',
    'footer.rights': 'All rights reserved.',
    'page.services': 'Services',
    'page.about': 'About AiPeak',
    'page.contact': 'Contact',
    'page.legal': 'Legal notice',
    'page.privacy': 'Privacy policy',
    'page.terms': 'Terms of sale',
    '404.title': 'Page not found',
    '404.body': 'The page you are looking for does not exist or has moved.',
    '404.back': 'Back to home',
  },
  fr: {
    'meta.title': 'AiPeak · Conseil en affaires et en finance',
    'meta.description':
      "AiPeak propose des conseils en affaires et en finance sur mesure, axés sur les opportunités d'investissement et la croissance stratégique des entrepreneurs et des entreprises.",
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer le menu',
    'nav.language': 'Langue',
    'cta.book': 'Obtenir une consultation gratuite',
    'cta.services': 'Découvrir nos services',
    skip: 'Aller au contenu',
    'placeholder.title': 'Page en construction',
    'placeholder.body':
      'Cette page fait partie de la refonte du site AiPeak et sera bientôt disponible.',
    'footer.tagline':
      "AiPeak s'engage à guider les entreprises vers leurs objectifs stratégiques et financiers. Nos services de conseil reposent sur l'innovation, l'expertise et un engagement envers la réussite entrepreneuriale.",
    'footer.company': 'Entreprise',
    'footer.legal': 'Informations légales',
    'footer.office': 'Bureau',
    'footer.rights': 'Tous droits réservés.',
    'page.services': 'Services',
    'page.about': 'À propos d’AiPeak',
    'page.contact': 'Contact',
    'page.legal': 'Mentions légales',
    'page.privacy': 'Politique de confidentialité',
    'page.terms': 'Conditions générales de vente',
    '404.title': 'Page introuvable',
    '404.body': "La page que vous cherchez n'existe pas ou a été déplacée.",
    '404.back': "Retour à l'accueil",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];
