import { getEntry } from 'astro:content'
import type { SiteSettings } from '../content/schemas'

export async function getSiteSettings(): Promise<SiteSettings> {
  const entry = await getEntry('site', 'settings')
  if (!entry) {
    throw new Error('Missing site settings entry in src/content/site.json')
  }
  return entry.data
}
