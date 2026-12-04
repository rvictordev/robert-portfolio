import type { GlobalConfig } from 'payload'

// One named tab per section of the Home page, in page order.
// Named tabs nest the data in the API: site.hero.headline, site.about.heading, and so on.
// Selected work and Index of work have no tab because they come from the projects collection.
export const Site: GlobalConfig = {
  slug: 'site',
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          label: 'Hero',
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              defaultValue: 'Web Developer · Davao / Everywhere',
            },
            // The headline has one italic accent word, so it is stored in two parts.
            {
              name: 'headline',
              type: 'textarea',
              admin: { description: 'e.g. "Making room" then a new line "for". A new line becomes a line break.' },
            },
            { name: 'headlineAccent', type: 'text', admin: { description: 'e.g. "meaning." Shown in italic green.' } },
            // The intro starts with a bold lead, so it is stored in two parts too.
            { name: 'introLead', type: 'text', admin: { description: 'Shown in bold, e.g. "I’m Robert Ducusin"' } },
            {
              name: 'introFirst',
              type: 'textarea',
              admin: { description: 'Follows the bold lead directly, so start with the comma: ", a web developer at…"' },
            },
            {
              name: 'introHighlight', type: 'text', admin: { description: 'highlight text within the intro' }
            },
            {
              name: 'introSecond',
              type: 'textarea',
              admin: { description: 'this comes after the intro highlight' },
            },
            { name: 'ctaLabel', type: 'text', defaultValue: 'A few things I’ve made' },
            // Shown on the right of the hero. Without one, the hero keeps its text-only layout.
            {
              name: 'portrait',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Shown in a circle on Charcoal. Best as a square PNG cut-out (transparent background), at least 1000px wide, head and shoulders.' },
            },
          ],
        },
        {
          name: 'about',
          label: 'About',
          fields: [
            { name: 'eyebrow', type: 'text', defaultValue: 'A little about me' },
            {
              name: 'heading',
              type: 'textarea',
              defaultValue: 'Small studio.\nOpen mind.',
              admin: { description: 'A new line becomes a line break.' },
            },
            {
              name: 'paragraphs',
              type: 'array',
              labels: { singular: 'Paragraph', plural: 'Paragraphs' },
              fields: [{ name: 'text', type: 'textarea', required: true }],
            },
            {
              name: 'facts',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'value', type: 'text', required: true },
              ],
            },
            // Shown under the facts, one row per group. The logo comes from apps/web/public/icons:
            // to add a new one, fetch it there first, then add its file name to `options`.
            {
              name: 'techStack',
              label: 'Tech stack',
              type: 'array',
              labels: { singular: 'Tool', plural: 'Tools' },
              admin: { description: 'Tools are grouped by their Group, in the order listed here.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true },
                    {
                      name: 'group',
                      type: 'select',
                      required: true,
                      defaultValue: 'build',
                      options: [
                        { label: 'Build', value: 'build' },
                        { label: 'CMS & data', value: 'cms' },
                        { label: 'Tooling', value: 'tooling' },
                        { label: 'Design', value: 'design' },
                      ],
                    },
                    {
                      name: 'icon',
                      type: 'select',
                      admin: { description: 'The tool’s real logo. Leave empty for the name only.' },
                      options: [
                        'astro', 'claude-code', 'css', 'docker', 'figma', 'github', 'html', 'javascript', 'mysql',
                        'nextjs', 'nodejs', 'payload', 'php', 'playwright', 'pnpm', 'postgres', 'react', 'shopify',
                        'tailwindcss', 'typescript', 'vercel', 'vitest', 'wordpress',
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'seo',
          label: 'SEO',
          fields: [
            { name: 'title', type: 'text' },
            { name: 'description', type: 'textarea' },
            { name: 'image', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}
