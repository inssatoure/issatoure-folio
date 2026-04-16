import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Project Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Project URL',
      type: 'url',
    }),
    defineField({
      name: 'gradient',
      title: 'Gradient Colors',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Exactly 2 hex color strings, e.g. ["#1877F2", "#0A5ED9"]',
      validation: (Rule) => Rule.max(2).min(2),
    }),
    defineField({
      name: 'tech',
      title: 'Technologies / Tags',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Slug-style identifiers that match SVG filenames in /public/skills/',
    }),
    defineField({
      name: 'image',
      title: 'Project Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'description',
      media: 'image',
    },
  },
})
