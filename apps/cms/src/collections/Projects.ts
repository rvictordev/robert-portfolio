import { slugField } from 'payload'
import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'disciplines', 'featured', 'order'],
  },
  access: {
    read: () => true, // public, so Astro can fetch without logging in
  },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField({ useAsSlug: 'name' }), // auto-generates a unique URL slug from the name

    {
      name: 'disciplines', // the "project type" shown as tags
      type: 'select',
      hasMany: true,
      required: true,
      options: [
        { label: 'Identity', value: 'identity' },
        { label: 'Digital', value: 'digital' },
        { label: 'Packaging', value: 'packaging' },
        { label: 'Strategy', value: 'strategy' },
        { label: 'Editorial', value: 'editorial' },
        { label: 'Art Direction', value: 'art-direction' },
        { label: 'E-commerce', value: 'e-commerce' },
      ],
    },
    {
      name: 'description',
      type: 'text',
      required: true,
      admin: { description: 'One line shown on the home page cards.' },
    },
    {
      type: 'row', // layout only, puts the three fields side by side
      fields: [
        {
            name: 'company',
            type: 'select',
            required: true,
            defaultValue: 'born-digital',
            options: [
                { label: 'Born Digital', value: 'born-digital' },
                { label: 'Personal', value: 'personal' },
            ],
        },
        { name: 'role', type: 'text' },
        { name: 'year', type: 'text' },
      ],
    },
    {
      name: 'url',
      type: 'text',
      label: 'Website URL',
      admin: { description: 'The live site, linked from the project page. e.g. https://example.com/' },
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Show as a large card in Selected work. Every project is listed in the Index of work.',
      },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers come first in Selected work.' },
    },
    { name: 'overview', type: 'textarea' },
    { name: 'body', type: 'richText' }, // uses the Lexical editor from your config
  ],
}