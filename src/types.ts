export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  duration: string;
  suitability: string;
  iconName: string; // references to Lucide icon strings
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  qualification: string;
  experience: string;
  photoUrl: string;
  specialties: string[];
  philosophy: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  treatment: string;
  avatarSeed: string; // for high-quality fallback seed or direct avatar
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Benefit {
  title: string;
  description: string;
  iconName: string;
}

export interface Stat {
  value: string;
  numericCount: number;
  suffix: string;
  label: string;
}
