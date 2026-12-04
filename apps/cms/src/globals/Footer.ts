import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true },
  fields: [
    { name: 'eyebrow', type: 'text', defaultValue: 'Have something in mind?' },
    { name: 'headline', type: 'text', defaultValue: 'Let’s make it' },
    { name: 'headlineAccent', type: 'text', defaultValue: 'matter.' },
    { name: 'email', type: 'email', required: true },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Say hello ↗' },
    {
      name: 'links',
      type: 'array',
      admin: { description: 'Social links. The email link is added automatically.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'copyrightName',
      type: 'text',
      defaultValue: 'Fieldnotes Studio',
      admin: { description: 'The year is added at build time, so you never edit it.' },
    },
    { name: 'signOff', type: 'text', defaultValue: 'Made with intention' },
  ],
}
