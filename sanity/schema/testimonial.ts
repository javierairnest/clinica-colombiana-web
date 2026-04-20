export const testimonial = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'patientName', title: 'Patient Name', type: 'string' },
    { name: 'specialty', title: 'Service Received', type: 'string' },
    { name: 'text_es', title: 'Testimonial (Spanish)', type: 'text' },
    { name: 'text_en', title: 'Testimonial (English)', type: 'text' },
    { name: 'rating', title: 'Rating (1-5)', type: 'number', validation: (R: any) => R.min(1).max(5) },
    { name: 'featured', title: 'Featured on Homepage', type: 'boolean', initialValue: false },
  ],
  preview: { select: { title: 'patientName', subtitle: 'specialty' } },
};
