import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const dateRangeRefinement = (data: {
  publishedDate: Date;
  updatedDate?: Date;
}) => !data.updatedDate || data.updatedDate >= data.publishedDate;

const dateRangeMessage = {
  message: 'updatedDate must be on or after publishedDate',
  path: ['updatedDate'],
};

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      publishedDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z
        .array(
          z.object({
            id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
            name: z.string(),
          }),
        )
        .optional(),
    })
    .refine(dateRangeRefinement, dateRangeMessage),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      publishedDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
    })
    .refine(dateRangeRefinement, dateRangeMessage),
});

export const collections = { posts, pages };
