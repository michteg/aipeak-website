// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.aipeak.io',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // Old Framer URLs. Vercel applies vercel.json first; static hosts
  // such as GitHub Pages get these generated redirect pages instead.
  redirects: {
    '/service/business-strategy-01': '/en/services/business-strategy/',
    '/service/finance-management-02': '/en/services/finance-management/',
    '/service/small-business-03': '/en/services/small-business/',
    '/service/growth-planner-04': '/en/services/growth-planner/',
    '/service/project-management-05': '/en/services/project-management/',
    '/service/entrepreneur-growth-support-06': '/en/services/entrepreneur-growth-support/',
    '/service/government-project-consultation-07': '/en/services/government-project-consultation/',
    '/service/global-business-strategy-08': '/en/services/global-business-strategy/',
    '/service': '/en/services/',
    '/about': '/en/about/',
    '/contact': '/en/contact/',
    '/fr/service/business-strategy-01': '/fr/services/business-strategy/',
    '/fr/service/finance-management-02': '/fr/services/finance-management/',
    '/fr/service/small-business-03': '/fr/services/small-business/',
    '/fr/service/growth-planner-04': '/fr/services/growth-planner/',
    '/fr/service/project-management-05': '/fr/services/project-management/',
    '/fr/service/entrepreneur-growth-support-06': '/fr/services/entrepreneur-growth-support/',
    '/fr/service/government-project-consultation-07':
      '/fr/services/government-project-consultation/',
    '/fr/service/global-business-strategy-08': '/fr/services/global-business-strategy/',
    '/fr/service': '/fr/services/',
    '/fr/about': '/fr/a-propos/',
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      filter: (page) => page !== 'https://www.aipeak.io/' && !page.endsWith('/404/'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
