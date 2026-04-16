import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Frontend', value: 'frontend'},
          {title: 'User Interface / Design', value: 'userInterface'},
          {title: 'Other', value: 'other'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Skill Name',
      type: 'string',
      description: 'Human-readable name, e.g. "React" or "Figma"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'svgName',
      title: 'SVG Filename (without .svg)',
      type: 'string',
      description: 'Matches file in /public/skills/, e.g. "react" for react.svg',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first within each category',
    }),
  ],
  orderings: [
    {
      title: 'Category then Order',
      name: 'categoryOrderAsc',
      by: [
        {field: 'category', direction: 'asc'},
        {field: 'order', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
    },
  },
})
