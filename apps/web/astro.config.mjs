// @ts-check
import { defineConfig } from 'astro/config';

// Use an explicit public URL when supplied. Vercel's production project domain is a safe
// fallback for deploy previews too, so their canonical URLs still point to the live site.
// Local development keeps its own origin.
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4322');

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
