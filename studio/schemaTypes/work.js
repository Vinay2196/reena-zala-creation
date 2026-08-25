// studio/schemaTypes/work.js
export default {
  name: 'work',
  title: 'Portfolio Designs',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Design Name',
      type: 'string',
      description: 'e.g., Traditional Gamthi Chaniya Choli, Zardosi Handwork Blouse, Flared Anarkali',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Navratri Special', value: 'Navratri Special' },
          { title: 'Designer Blouses', value: 'Designer Blouses' },
          { title: 'Custom Dresses', value: 'Custom Dresses' },
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Garment Photo',
      type: 'image',
      options: {
        hotspot: true, // Focus on embroidery, dori back, or border
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      title: 'Display Position (1, 2, 3...)',
      type: 'number',
    },
  ],
}