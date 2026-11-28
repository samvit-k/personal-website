import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // one or two sentences, used in lists
      dates: z.string(), // display string, e.g. "Jun – Jul 2026"
      context: z.string().optional(), // e.g. "SanD Hacks 2026"
      stack: z.array(z.string()).max(7), // most important first
      repo: z.url().optional(),
      demo: z.url().optional(),
      demoLabel: z.string().default('Live Demo'),
      featured: z.boolean().default(false), // shown on the homepage
      order: z.number(), // lower comes first
      image: image().optional(),
      imageAlt: z.string().optional(),
      resumeBullets: z.array(z.string()).default([]),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const entry = z.object({
  org: z.string(),
  role: z.string().optional(),
  location: z.string().optional(),
  dates: z.string().optional(),
  url: z.url().optional(),
  bullets: z.array(z.string()).default([]),
});

// Each top-level key in resume.yaml is one section, rendered in `order`.
const resume = defineCollection({
  loader: file('src/data/resume.yaml'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    entries: z.array(entry).optional(),
    skills: z.array(z.object({ label: z.string(), items: z.string() })).optional(),
  }),
});

export const collections = { projects, writing, resume };
