import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  access: { read: () => true },
  fields: [
    { name: 'brandName', type: 'text', required: true, defaultValue: 'Fieldnotes' },
    { name: 'brandTagline', type: 'text', defaultValue: 'Independent Design Practice' },
    {
      name: 'navLinks',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      admin: { description: 'Write anchors as /#work so they also work from project pages.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
    {
      name: 'availability',
      type: 'group',
      fields: [
        { name: 'show', type: 'checkbox', defaultValue: true },
        {
          name: 'text',
          type: 'text',
          defaultValue: 'Available for select projects',
          admin: { condition: (_, siblingData) => Boolean(siblingData?.show) },
        },
      ],
    },
  ],
}
