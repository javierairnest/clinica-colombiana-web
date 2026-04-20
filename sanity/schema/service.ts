export const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    { name: 'name_es', title: 'Name (Spanish)', type: 'string', validation: (R: any) => R.required() },
    { name: 'name_en', title: 'Name (English)', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name_es' }, validation: (R: any) => R.required() },
    { name: 'icon', title: 'Icon (emoji or SVG name)', type: 'string' },
    { name: 'image', title: 'Hero Image', type: 'image', options: { hotspot: true } },
    { name: 'shortDesc_es', title: 'Short Description (ES)', type: 'text', rows: 2 },
    { name: 'shortDesc_en', title: 'Short Description (EN)', type: 'text', rows: 2 },
    { name: 'description_es', title: 'Full Description (ES)', type: 'array', of: [{ type: 'block' }] },
    { name: 'description_en', title: 'Full Description (EN)', type: 'array', of: [{ type: 'block' }] },
    { name: 'treatments', title: 'Treatments', type: 'array', of: [{ type: 'object', fields: [
      { name: 'name_es', type: 'string', title: 'Name ES' },
      { name: 'name_en', type: 'string', title: 'Name EN' },
      { name: 'desc_es', type: 'text', title: 'Description ES' },
    ]}]},
    { name: 'benefits', title: 'Benefits', type: 'array', of: [{ type: 'object', fields: [
      { name: 'title_es', type: 'string', title: 'Title ES' },
      { name: 'title_en', type: 'string', title: 'Title EN' },
      { name: 'desc_es', type: 'text', title: 'Description ES' },
    ]}]},
    { name: 'specialists', title: 'Specialists', type: 'array', of: [{ type: 'reference', to: [{ type: 'doctor' }] }] },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
  preview: { select: { title: 'name_es', media: 'image' } },
};
