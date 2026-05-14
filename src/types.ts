export type Language = 'en' | 'ar';

export interface Service {
  id: string;
  title: Record<Language, string>;
  price?: Record<Language, string>;
  duration?: Record<Language, string>;
  variants?: {
    label: Record<Language, string>;
    price: Record<Language, string>;
  }[];
}

export interface Testimonial {
  text: Record<Language, string>;
  author: string;
}
