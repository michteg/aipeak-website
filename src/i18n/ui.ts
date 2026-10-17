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
    'meta.title': 'AiPeak · Business & financial consulting in Kigali',
    'meta.description':
      'AiPeak helps entrepreneurs, SMEs and public institutions grow with clear strategy, sound finances and disciplined execution.',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close menu',
    'nav.language': 'Language',
    'cta.book': 'Book a free 30-min call',
    'cta.services': 'Explore our services',
    skip: 'Skip to content',
    'hero.eyebrow': 'Business & financial consulting · Kigali',
    'hero.title': 'Reach your next peak with a clear plan.',
    'hero.lead':
      'Strategy, finance and execution support for entrepreneurs, growing companies and public projects across Africa.',
    'placeholder.title': 'Page under construction',
    'placeholder.body':
      'This page is part of the AiPeak website redesign and will be available soon.',
    'footer.tagline': 'AiPeak guides businesses towards their strategic and financial goals.',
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
    'meta.title': 'AiPeak · Conseil en stratégie et en finance à Kigali',
    'meta.description':
      'AiPeak aide les entrepreneurs, les PME et les institutions publiques à croître grâce à une stratégie claire, des finances solides et une exécution rigoureuse.',
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer le menu',
    'nav.language': 'Langue',
    'cta.book': 'Réserver un appel gratuit de 30 min',
    'cta.services': 'Découvrir nos services',
    skip: 'Aller au contenu',
    'hero.eyebrow': 'Conseil en stratégie et en finance · Kigali',
    'hero.title': 'Atteignez votre prochain sommet avec un plan clair.',
    'hero.lead':
      "Stratégie, finance et accompagnement à l'exécution pour les entrepreneurs, les entreprises en croissance et les projets publics en Afrique.",
    'placeholder.title': 'Page en construction',
    'placeholder.body':
      'Cette page fait partie de la refonte du site AiPeak et sera bientôt disponible.',
    'footer.tagline':
      'AiPeak accompagne les entreprises vers leurs objectifs stratégiques et financiers.',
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
