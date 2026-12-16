import { defineConfig } from 'astro/config'

// .taste-skill holds the design checker's Chrome profile: watching its locked files crashes the dev server
export default defineConfig({
  output: 'static',
  site: 'https://www.dctbangkok.com',
  markdown: {
    smartypants: false,
  },
  vite: {
    server: {
      watch: {
        ignored: ['**/.taste-skill/**'],
      },
    },
  },
})
