import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'uniform',
  title: 'Uniform',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'philosophy',
      title: 'Philosophy',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'slots',
      title: 'Slots',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'uniformSlot' }] }],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: 'name' },
  },
});
