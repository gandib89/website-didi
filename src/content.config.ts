import { defineCollection } from 'astro:content'
import { file, glob } from 'astro/loaders'
import {
  briefSchema,
  insightSchema,
  partnerSchema,
  programmeSchema,
  siteSettingsSchema,
  testimonialChapterSchema,
  upcomingGroupSchema,
} from './content/schemas'

export const collections = {
  programmes: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/programmes' }),
    schema: programmeSchema,
  }),
  insights: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/insights' }),
    schema: insightSchema,
  }),
  testimonials: defineCollection({
    loader: file('src/content/testimonials.json'),
    schema: testimonialChapterSchema,
  }),
  upcoming: defineCollection({
    loader: file('src/content/upcoming.json'),
    schema: upcomingGroupSchema,
  }),
  partners: defineCollection({
    loader: file('src/content/partners.json'),
    schema: partnerSchema,
  }),
  briefs: defineCollection({
    loader: file('src/content/briefs.json'),
    schema: briefSchema,
  }),
  site: defineCollection({
    loader: file('src/content/site.json', {
      parser: (text) => ({ settings: JSON.parse(text) }),
    }),
    schema: siteSettingsSchema,
  }),
}
