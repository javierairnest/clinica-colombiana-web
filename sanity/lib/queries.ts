import groq from 'groq';

export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id, slug, name_es, name_en, shortDesc_es, shortDesc_en, icon, image
  }
`;

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    _id, slug, name_es, name_en, description_es, description_en,
    treatments, benefits, image,
    "specialists": specialists[]->{ name, specialty, slug, photo }
  }
`;

export const doctorsQuery = groq`
  *[_type == "doctor"] | order(order asc) {
    _id, slug, name, specialty, photo, bio_es, bio_en
  }
`;

export const doctorBySlugQuery = groq`
  *[_type == "doctor" && slug.current == $slug][0] {
    _id, name, specialty, photo, bio_es, bio_en,
    education, certifications, languages
  }
`;

export const testimonialsQuery = groq`
  *[_type == "testimonial" && featured == true] | order(_createdAt desc) [0...6] {
    _id, patientName, specialty, text_es, text_en, rating
  }
`;

export const faqsQuery = groq`
  *[_type == "faq"] | order(order asc) {
    _id, question_es, question_en, answer_es, answer_en, category
  }
`;

export const blogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) [0...9] {
    _id, slug, title_es, title_en, excerpt_es, excerpt_en,
    publishedAt, mainImage, "author": author->{ name, photo }
  }
`;

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id, slug, title_es, title_en, body_es, body_en,
    publishedAt, mainImage, seo,
    "author": author->{ name, photo, bio_es, bio_en }
  }
`;
