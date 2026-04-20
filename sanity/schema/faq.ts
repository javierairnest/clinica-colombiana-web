export const faq = {
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    { name: 'question_es', title: 'Question (Spanish)', type: 'string' },
    { name: 'question_en', title: 'Question (English)', type: 'string' },
    { name: 'answer_es', title: 'Answer (Spanish)', type: 'text' },
    { name: 'answer_en', title: 'Answer (English)', type: 'text' },
    { name: 'category', title: 'Category', type: 'string', options: { list: [
      { title: 'General', value: 'general' },
      { title: 'Implantología', value: 'implantologia' },
      { title: 'Ortodoncia', value: 'ortodoncia' },
      { title: 'Precios', value: 'precios' },
    ]}},
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
  preview: { select: { title: 'question_es', subtitle: 'category' } },
};
