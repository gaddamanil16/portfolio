import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Files starting with "_" are ignored (see src/content/blog/_template.md.txt).
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Set for posts published elsewhere (e.g. Medium): lists show a ↗ badge and the post page links out.
    externalUrl: z.string().url().optional(),
    cover: z.string().optional(),
  }),
});

export const collections = { blog };
