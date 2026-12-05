import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });
const figure = z.object({
    src: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    style: z.enum(['plot', 'illustration', 'case-figure', 'genome']).optional(),
});
const project = z.object({
  title: z.string(),
  summary: z.string(),
  meta: z.string().optional(),
  year: z.number().int().optional(),
  featured: z.number().int().positive().optional(),
  links: z.array(link).default([]),
  figure: figure.optional(),
  detailFigure: figure.optional(),
});

export const collections = {
  research: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/research' }),
    schema: project,
  }),
  engineering: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/engineering' }),
    schema: project,
  }),
  publications: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/publications' }),
    schema: z.object({
      title: z.string(),
      authors: z.array(z.string()),
      venue: z.string(),
      year: z.number().int(),
      status: z.string().min(1),
      links: z.array(link),
      abstract: z.string().optional(),
      bibtex: z.string().optional(),
    }),
  }),
};
