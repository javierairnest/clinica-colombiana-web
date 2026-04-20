export const blogPost = {
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    { name: 'title_es', title: 'Title (Spanish)', type: 'string' },
    { name: 'title_en', title: 'Title (English)', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title_es' } },
    { name: 'author', title: 'Author', type: 'reference', to: [{ type: 'doctor' }] },
    { name: 'mainImage', title: 'Main Image', type: 'image', options: { hotspot: true } },
    { name: 'excerpt_es', title: 'Excerpt (Spanish)', type: 'text', rows: 3 },
    { name: 'excerpt_en', title: 'Excerpt (English)', type: 'text', rows: 3 },
    { name: 'body_es', title: 'Body (Spanish)', type: 'array', of: [{ type: 'block' }, { type: 'image' }] },
    { name: 'body_en', title: 'Body (English)', type: 'array', of: [{ type: 'block' }, { type: 'image' }] },
    { name: 'publishedAt', title: 'Published At', type: 'datetime' },
    { name: 'seo', title: 'SEO', type: 'object', fields: [
      { name: 'metaTitle', type: 'string', title: 'Meta Title' },
      { name: 'metaDescription', type: 'text', title: 'Meta Description', rows: 2 },
    ]},
  ],
  preview: { select: { title: 'title_es', media: 'mainImage' } },
};
