import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

const author = z.union([
  z.string(),
  z.object({ name: z.string(), me: z.boolean().default(false) }),
]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    role: z.string().optional(),
    summary: z.string(),
    stack: z.array(z.string()),
    links: z.array(link).optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    year: z.number(),
    type: z.string(),
    title: z.string(),
    authors: z.array(author),
    venue: z.string(),
    doi: z.string().optional(),
    bibtex: z.string().optional(),
  }),
});

// Experience and education share the same shape
const timelineEntry = z.object({
  startYear: z.number(), // only used for sorting
  period: z.string(),    // visible text
  title: z.string(),
  organization: z.string(),
  location: z.string().optional(),
  description: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  stack: z.array(z.string()).optional(),
});

const experience = defineCollection({
  loader: file('./src/data/experience.yaml'),
  schema: timelineEntry,
});

const education = defineCollection({
  loader: file('./src/data/education.yaml'),
  schema: timelineEntry,
});

export const collections = { projects, publications, experience, education };