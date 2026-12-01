import { z, defineCollection } from 'astro:content';

// YAML auto-parses "YYYY-MM-DD HH:MM:SS" as a Date object.
// Convert it to a consistent "YYYY-MM-DD" string so our date utilities work
// correctly without timezone surprises.
const dateToIsoString = z
  .union([
    // Already a string (some entries may have been stored differently)
    z.string().transform((s) => s.split(' ')[0].split('T')[0]),
    // Date object from YAML auto-parsing → normalize to UTC "YYYY-MM-DD"
    z.date().transform((d) => d.toISOString().slice(0, 10)),
  ]);

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    layout: z.string(),
    title: z.string(),
    date: dateToIsoString,
    categories: z.string().optional(),
    illustration: z.string().optional(),
  }),
});

const comics = defineCollection({
  type: 'content',
  schema: z.object({
    layout: z.string(),
    title: z.string(),
    permalink: z.string().optional(),
    show_title: z.boolean().optional(),
  }),
});

export const collections = { posts, comics };
