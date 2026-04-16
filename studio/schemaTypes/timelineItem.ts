import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'timelineItem',
  title: 'Timeline Item',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Job title, role, or year label',
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle / Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'year',
      title: 'Year / Period Label',
      type: 'string',
      description: 'e.g. "2024" or "2019 – 2022"',
    }),
    defineField({
      name: 'size',
      title: 'Node Size',
      type: 'string',
      options: {
        list: [
          {title: 'Small', value: 'small'},
          {title: 'Large', value: 'large'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'nodeType',
      title: 'Node Type',
      type: 'string',
      options: {
        list: [
          {title: 'Checkpoint', value: 'checkpoint'},
          {title: 'Converge', value: 'converge'},
          {title: 'Diverge', value: 'diverge'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'alignment',
      title: 'Alignment',
      type: 'string',
      options: {
        list: [
          {title: 'Left Side', value: 'leftSide'},
          {title: 'Right Side', value: 'rightSide'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'image',
      title: 'Logo / Icon Image',
      type: 'image',
      description: 'Company or institution logo shown on the timeline node',
      options: {hotspot: true},
    }),
    defineField({
      name: 'slideImage',
      title: 'Slide / Preview Image',
      type: 'image',
      description: 'Larger image shown in the timeline slide panel',
      options: {hotspot: true},
    }),
    defineField({
      name: 'shouldDrawLine',
      title: 'Draw Connector Line',
      type: 'boolean',
      description: 'Whether to draw the vertical line after this node',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (top of timeline)',
      validation: (Rule) => Rule.required(),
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
      title: 'title',
      subtitle: 'subtitle',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || '(untitled)',
        subtitle: subtitle
          ? subtitle.length > 60
            ? subtitle.slice(0, 60) + '…'
            : subtitle
          : '',
        media,
      }
    },
  },
})
