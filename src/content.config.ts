import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const summary = z.object({
  title: z.string(),
  summary: z.string(),
});

export const collections = {
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
    schema: summary.extend({
      article: z.string().optional(),
      kind: z.string(),
      date: z.coerce.date().optional(),
      order: z.number().default(100),
      featured: z.boolean().default(false),
    }),
  }),
  writing: defineCollection({
    loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
    schema: summary.extend({ date: z.coerce.date() }),
  }),
};
