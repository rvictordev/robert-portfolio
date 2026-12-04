// @ts-check
import { defineConfig } from 'astro/config';

// The public address of the site, used for canonical links, link previews and the sitemap.
// Set SITE_URL on the host when the domain is chosen (Phase 5).
const site = process.env.SITE_URL ?? 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
  site,
  image: {
    // Any local CMS port, so the CMS can move off 3000 when another project uses it.
    remotePatterns: [{ protocol: 'http', hostname: 'localhost' }],
  },
});
