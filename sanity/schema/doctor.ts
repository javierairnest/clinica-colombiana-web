export const doctor = {
  name: 'doctor',
  title: 'Doctor',
  type: 'document',
  fields: [
    { name: 'name', title: 'Full Name', type: 'string', validation: (R: any) => R.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' }, validation: (R: any) => R.required() },
    { name: 'specialty', title: 'Specialty (ES)', type: 'string' },
    { name: 'specialty_en', title: 'Specialty (EN)', type: 'string' },
    { name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } },
    { name: 'bio_es', title: 'Bio (Spanish)', type: 'text' },
    { name: 'bio_en', title: 'Bio (English)', type: 'text' },
    { name: 'education', title: 'Education', type: 'array', of: [{ type: 'string' }] },
    { name: 'certifications', title: 'Certifications', type: 'array', of: [{ type: 'string' }] },
    { name: 'languages', title: 'Languages', type: 'array', of: [{ type: 'string' }] },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
  preview: { select: { title: 'name', subtitle: 'specialty', media: 'photo' } },
};
