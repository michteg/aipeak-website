import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entries live in <locale>/<slug>.md, so ids look like "fr/business-strategy".
const services = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      pillar: z.enum(['diagnosis', 'strategy', 'financing', 'execution', 'success']),
      image: image(),
      summary: z.string(),
      features: z.array(z.object({ title: z.string(), text: z.string() })),
      benefits: z.string(),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/legal' }),
  schema: z.object({ title: z.string(), updated: z.coerce.date() }),
});

export const collections = { services, legal };
