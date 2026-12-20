import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
	work: defineCollection({
		// Load Markdown files in the src/content/work directory.
		loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
		schema: ({ image }) => z.object({
			title: z.string(),
			description: z.string(),
			role: z.string(),
			year: z.number(),
			// Lowest number is shown first, as the large card.
			order: z.number(),
			tags: z.array(z.string()),
			img: image(),
			img_alt: z.string(),
			links: z.array(z.object({ label: z.string(), url: z.url() })).min(1),
		}),
	}),
};
