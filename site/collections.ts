import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { articleCollection } from '~/utils/collection';
import { preset } from './preset';

export const collections = {
  posts: articleCollection('./src/content/posts', preset === 'minimal' ? ['**/*.{md,mdx}', '!examples/**'] : undefined),
  projects: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      published: z.coerce.date(),
      status: z.string().default('进行中'),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      link: z.url().optional(),
    }),
  }),
  dynamic: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/dynamic' }),
    schema: z.object({
      published: z.coerce.date(),
      pinned: z.boolean().default(false),
      location: z.string().default(''),
      draft: z.boolean().default(false),
    }),
  }),
};
