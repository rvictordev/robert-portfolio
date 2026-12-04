// @ts-check
import { defineConfig } from 'astro/config';

// The public address of the site, used for canonical links, link previews and the sitemap.
// Set SITE_URL on the host when the domain is chosen (Phase 5).
const site = process.env.SITE_URL ?? 'http://localhost:4321';

// The CMS the images come from: PAYLOAD_URL on Vercel (the hosted CMS), localhost here.
const cms = new URL(process.env.PAYLOAD_URL ?? 'http://localhost:3000');

// https://astro.build/config
export default defineConfig({
  site,
  image: {
    remotePatterns: [
      // Any local CMS port, so the CMS can move off 3000 when another project uses it.
      { protocol: 'http', hostname: 'localhost' },
      // The hosted CMS. Images are served through it (/api/media/file/…) from Vercel Blob.
      { protocol: cms.protocol.replace(':', ''), hostname: cms.hostname },
    ],
  },
});
