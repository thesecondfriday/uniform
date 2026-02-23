import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'commerce', title: 'Commerce' },
    { name: 'editorial', title: 'Editorial' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ── Identity ──────────────────────────────────────────
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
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
      name: 'brand',
      title: 'Brand',
      type: 'reference',
      to: [{ type: 'brand' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slotType',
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

    // ── Commerce (from Impact feed) ───────────────────────
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      group: 'commerce',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      group: 'commerce',
      initialValue: 'USD',
    }),
    defineField({
      name: 'affiliateUrl',
      title: 'Affiliate URL (Primary)',
      type: 'url',
      group: 'commerce',
      description: 'Impact affiliate link — the default outbound URL.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Product Images',
      type: 'array',
      group: 'commerce',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'url', type: 'url', title: 'Image URL' }),
            defineField({ name: 'alt', type: 'string', title: 'Alt Text' }),
            defineField({ name: 'width', type: 'number', title: 'Width' }),
            defineField({ name: 'height', type: 'number', title: 'Height' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'variants',
      title: 'Size Variants',
      type: 'array',
      group: 'commerce',
      description: 'Each size maps to a brand affiliate URL.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'size', type: 'string', title: 'Size' }),
            defineField({ name: 'affiliateUrl', type: 'url', title: 'Affiliate URL for this size' }),
            defineField({ name: 'available', type: 'boolean', title: 'Available', initialValue: true }),
          ],
        },
      ],
    }),

    // ── Uniform flags ─────────────────────────────────────
    defineField({
      name: 'isDefault',
      title: 'Is Default Product',
      type: 'boolean',
      description: 'Is this the default product for its slot?',
      initialValue: false,
    }),
    defineField({
      name: 'isAlternate',
      title: 'Is Alternate Product',
      type: 'boolean',
      description: 'Is this an alternate for a slot (budget or climate)?',
      initialValue: false,
    }),
    defineField({
      name: 'alternateReason',
      title: 'Alternate Reason',
      type: 'string',
      options: {
        list: [
          { title: 'Budget', value: 'budget' },
          { title: 'Climate', value: 'climate' },
        ],
      },
      hidden: ({ document }) => !document?.isAlternate,
    }),

    // ── Editorial (Uniform-owned) ─────────────────────────
    defineField({
      name: 'overview',
      title: 'Product Overview',
      type: 'text',
      group: 'editorial',
      description: 'Uniform\'s editorial description. This is NOT the brand\'s copy.',
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'whyDefault',
      title: 'Why This Is the Default',
      type: 'text',
      group: 'editorial',
      rows: 4,
    }),
    defineField({
      name: 'pros',
      title: 'Pros',
      type: 'array',
      group: 'editorial',
      of: [{ type: 'object', fields: [defineField({ name: 'text', type: 'string', title: 'Pro' })] }],
    }),
    defineField({
      name: 'cons',
      title: 'Cons',
      type: 'array',
      group: 'editorial',
      of: [{ type: 'object', fields: [defineField({ name: 'text', type: 'string', title: 'Con' })] }],
    }),
    defineField({
      name: 'whoItsFor',
      title: 'Who It\'s For',
      type: 'text',
      group: 'editorial',
      rows: 3,
    }),
    defineField({
      name: 'whoItsNotFor',
      title: 'Who It\'s Not For',
      type: 'text',
      group: 'editorial',
      rows: 3,
    }),
    defineField({
      name: 'tradeoffs',
      title: 'Tradeoffs',
      type: 'text',
      group: 'editorial',
      rows: 3,
    }),
    defineField({
      name: 'replacementGuidance',
      title: 'Replacement Guidance',
      type: 'text',
      group: 'editorial',
      rows: 3,
    }),
    defineField({
      name: 'fitNotes',
      title: 'Fit Notes',
      type: 'text',
      group: 'editorial',
      rows: 2,
    }),

    // ── SEO ───────────────────────────────────────────────
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      group: 'seo',
      validation: (Rule) => Rule.max(70),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      group: 'seo',
      rows: 2,
      validation: (Rule) => Rule.max(160),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'brand.name',
    },
  },
});
