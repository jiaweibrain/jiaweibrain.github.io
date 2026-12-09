import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const summary = z.object({
  title: z.string(),
  description: z.string(),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '*.md' }),
  schema: summary.extend({
    date: z.iso.date(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: summary.extend({
    order: z.number().int(),
  }),
});

export const collections = { writing, projects };
