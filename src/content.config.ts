import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    period: z.string(),
    context: z.string(),
    kind: z.enum(['Research', 'Robotics project']),
    tech: z.array(z.string()),
    overview: z.string(),
    contribution: z.array(z.string()),
    results: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    // Add photos to public/images/projects/ and list them here, e.g. "images/projects/rover-1.jpg"
    images: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
  }),
});

export const collections = { projects };
