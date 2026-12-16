import { z } from 'zod'

export const photoItemSchema = z.object({
  path: z.string().min(1),
  alt: z.string(),
})

export const programmeSchema = z.object({
  id: z.string().min(1),
  order: z.number().int(),
  featuredOnHome: z.boolean().default(false),
  title: z.string().min(1),
  paras: z.array(z.string().min(1)).min(1),
  cover: z.string().min(1),
  photos: z.array(z.string().min(1)).min(1),
})

export const insightSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  bylineName: z.string().min(1),
  bylineRole: z.string().min(1),
  bylineOrg: z.string().min(1),
  description: z.string().min(1),
  published: z.boolean().default(true),
  order: z.number().int(),
  inlinePhoto: photoItemSchema.optional(),
})

export const briefSchema = z.object({
  id: z.string().min(1),
  order: z.number().int(),
  title: z.string().min(1),
  paras: z.array(z.string().min(1)).min(1),
})

export const voiceSchema = z.object({
  initials: z.string().min(1),
  name: z.string().min(1),
  role: z.string(),
  text: z.string().min(1),
  summary: z.boolean().optional(),
})

export const testimonialChapterSchema = z.object({
  id: z.string().min(1),
  order: z.number().int(),
  session: z.string().min(1),
  where: z.string().min(1),
  note: z.string().min(1),
  photos: z.array(photoItemSchema).min(1),
  voices: z.array(voiceSchema).min(1),
})

export const upcomingGroupSchema = z.object({
  id: z.string().min(1),
  order: z.number().int(),
  title: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
})

export const partnerSchema = z.object({
  id: z.string().min(1),
  order: z.number().int(),
  name: z.string().min(1),
  role: z.string().min(1),
  logo: z.string().min(1),
  text: z.string().min(1),
})

export const logoSchema = z.object({
  path: z.string().min(1),
  name: z.string().min(1),
})

export const logoGroupSchema = z.object({
  title: z.string().min(1),
  logos: z.array(logoSchema).min(1),
})

export const highlightSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
})

export const siteSettingsSchema = z.object({
  siteTitle: z.string().min(1),
  brand: z.string().min(1),
  brandIcon: z.string().min(1),
  cta: z.string().min(1),
  contact: z.object({
    email: z.string().email(),
    whatsapp: z.string().min(1),
    whatsappLink: z.string().url(),
    office: z.string().min(1),
    linkedin: z.string().url(),
    facebook: z.string().url(),
  }),
  logoGroups: z.array(logoGroupSchema).min(1),
  highlights: z.array(highlightSchema).min(1),
  mosaic: z.array(photoItemSchema).min(1),
  tourFeatures: z.array(z.string().min(1)).min(1),
  tourPhotos: z.array(photoItemSchema).min(1),
})

export type PhotoItem = z.infer<typeof photoItemSchema>
export type Programme = z.infer<typeof programmeSchema>
export type Insight = z.infer<typeof insightSchema>
export type Brief = z.infer<typeof briefSchema>
export type Voice = z.infer<typeof voiceSchema>
export type TestimonialChapter = z.infer<typeof testimonialChapterSchema>
export type UpcomingGroup = z.infer<typeof upcomingGroupSchema>
export type Partner = z.infer<typeof partnerSchema>
export type Logo = z.infer<typeof logoSchema>
export type LogoGroup = z.infer<typeof logoGroupSchema>
export type Highlight = z.infer<typeof highlightSchema>
export type SiteSettings = z.infer<typeof siteSettingsSchema>
