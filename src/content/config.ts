import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    // One human sentence for the homepage route; falls back to the tagline.
    pitch: z.string().optional(),
    description: z.string(),
    role: z.string(),
    // Short label on project cards, e.g. AI or Backend.
    category: z.string().default('Backend'),
    year: z.string(),
    status: z.enum(['shipped', 'in-progress', 'coursework']),
    featured: z.boolean().default(false),
    repo: z.string().url().optional(),
    live: z.string().url().optional(),
    docs: z.string().url().optional(),
    stack: z.array(z.string()),
    highlights: z.array(z.string()).default([]),
    problem: z.string().optional(),
    constraints: z.array(z.string()).default([]),
    architecture: z.array(z.string()).default([]),
    decisions: z.array(z.string()).default([]),
    next: z.array(z.string()).default([]),
    // Optional flow diagram: io = endpoints, step = automated stage, gate = human checkpoint.
    pipeline: z
      .array(z.object({ label: z.string(), kind: z.enum(['io', 'step', 'gate']) }))
      .default([]),
    pipelineNote: z.string().optional(),
    // Product screenshots shown at the top of the case study.
    screenshots: z
      .array(z.object({ src: z.string(), w: z.number().optional(), h: z.number().optional(), alt: z.string(), caption: z.string().optional() }))
      .default([]),
    // Short prose sections; when present they replace the bullet lists.
    story: z.array(z.object({ heading: z.string(), body: z.array(z.string()) })).default([]),
    order: z.number().default(99),
  }),
});

export const collections = { projects };
