# DCT Bangkok website

Static site built with Astro and TypeScript, using Astro Content Collections (`src/content/`) validated by shared Zod schemas (`src/content/schemas.ts`).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # runs astro check && astro build to dist/
npm run preview  # preview the static build locally
```

Pages: `/`, `/about`, `/programmes`, `/testimonials`, `/partners`, `/tours`, `/insights`, `/contact`, and `/404`.

- Editable content lives in `src/content/` (`programmes/*.json`, `insights/*.md`, `testimonials.json`, `upcoming.json`, `partners.json`, `briefs.json`, and `site.json`), validated by `src/content/schemas.ts` and `src/content.config.ts`.
- The `assetUrl()` photo path helper lives in `src/lib/media.ts`, navigation in `src/lib/nav.ts`, and site settings loader in `src/lib/site.ts`.
- Photos and logos are served from `public/assets/`. To add photos to a programme, resize them to about 1600px wide, put them there and list them under `photos` in its JSON file.
- The enquiry form sends to Formspree (`src/pages/contact.astro`).
- Pushing to `main` builds and publishes the site to www.dctbangkok.com (`.github/workflows/deploy.yml`).

## quiet-site skill

`plugin/` packages this site's look and feel as a Claude Code skill (`quiet-site`) for building new sites: same layout, spacing and motion, with a per-site palette and fonts.

```
claude plugin marketplace add <path to this repo>/plugin
claude plugin install quiet-site@quiet-site
```

Installed copies are snapshots: after editing `plugin/`, bump `version` in both `.claude-plugin/*.json` files, then run `claude plugin marketplace update quiet-site` and `claude plugin update quiet-site@quiet-site`.

The plugin also connects the [designs.here](https://designs.here/designs/) MCP server (free designs). For Pro designs, add your key once: `claude mcp add --transport http designs-here-pro https://api.designs.here/mcp --header "Authorization: Bearer <key>"`. The designs.here licence allows use in your own and client sites, but not giving the designs away as a kit, so keep this plugin private.
