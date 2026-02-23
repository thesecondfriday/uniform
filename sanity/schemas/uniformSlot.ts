import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'uniformSlot',
  title: 'Uniform Slot',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Slot Name',
      type: 'string',
      description: 'e.g. "The Pant", "The Shoe"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Slot Type',
      type: 'string',
      options: {
        list: [
          { title: 'Pant', value: 'pant' },
          { title: 'Jacket', value: 'jacket' },
          { title: 'Knit', value: 'knit' },
          { title: 'Tee', value: 'tee' },
          { title: 'Shoe', value: 'shoe' },
          { title: 'Outer Layer', value: 'outer' },
          { title: 'Accessory', value: 'accessory' },
        ],
      },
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
      name: 'rationale',
      title: 'Rationale',
      type: 'text',
      rows: 3,
      description: 'Why this slot exists in the uniform.',
    }),
    defineField({
      name: 'defaultProduct',
      title: 'Default Product',
      type: 'reference',
      to: [{ type: 'product' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'alternateProduct',
      title: 'Alternate Product',
      type: 'reference',
      to: [{ type: 'product' }],
      description: 'Optional budget or climate alternative.',
    }),
    defineField({
      name: 'constraints',
      title: 'Constraints',
      type: 'text',
      rows: 2,
      description: 'What must be true of any product filling this slot.',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'type' },
  },
});
