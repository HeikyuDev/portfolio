import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    description: z.string(),
    summary: z.string(),
    lead: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
    demosTitle: z.string().default('El sistema en funcionamiento'),
    demosIntro: z.string().optional(),
    videos: z
      .array(
        z.object({
          src: z.string(),
          poster: z.string().optional(),
          ariaLabel: z.string(),
          label: z.string(),
          caption: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { projects };
