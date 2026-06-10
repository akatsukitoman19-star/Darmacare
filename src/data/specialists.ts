import { Doctor } from '../types';

export const specialists: Doctor[] = [
  {
    id: 'dr-sarah-mehra',
    name: 'Dr. Sarah Mehra',
    title: 'Senior Dermatologist & Medical Director',
    qualification: 'MD - Dermatology, Venereology & Leprosy (Gold Medalist), DNB',
    experience: '14+ Years in Clinical & Aesthetic Practice',
    photoUrl: '/src/assets/images/doctor_sarah_1781088005007.png',
    specialties: [
      'Clinical Dermatology',
      'Advanced Acne & Pigmentation',
      'Biological Peels & Melasma Care',
      'Diagnostic Skin Patches'
    ],
    philosophy: 'I believe in combining scientific, evidence-based dermatology with personalized care to restore and nurture your skin’s natural biological protective barriers.'
  },
  {
    id: 'dr-priya-kapoor',
    name: 'Dr. Priya Kapoor',
    title: 'Aesthetic Skin Specialist & Laser Surgeon',
    qualification: 'MD - Dermatology, Fellowship in Aesthetic Medicine (Germany)',
    experience: '10+ Years in Laser & Cosmetic Dermatology',
    photoUrl: '/src/assets/images/doctor_priya_1781088021151.png',
    specialties: [
      'Anti-Aging Lift & HIFU',
      'Signature HydraFacial & Glow Systems',
      'Laser Hair Removal & Carbon Peels',
      'PRP Dermal Rejuvenation'
    ],
    philosophy: 'Skincare is a form of self-care. My goal is to deliver subtle, elegant, natural-looking results that enhance your unique facial structures harmony effortlessly.'
  },
  {
    id: 'dr-aisha-khan',
    name: 'Dr. Aisha Khan',
    title: 'Senior Hair & Skin Expert (Trichologist)',
    qualification: 'MD - Dermatology, MSc in Trichology & Hair Transplant (London)',
    experience: '8+ Years in Hair Restorations & Scar Therapy',
    photoUrl: '/src/assets/images/doctor_aisha_1781088036117.png',
    specialties: [
      'Scalp PRP & Microsurgery Procedures',
      'Alopecia & Pattern Thinning Treatment',
      'Microneedling & Skin Tissue Repair',
      'Sensitive Skin Allergic Care'
    ],
    philosophy: 'Healthy hair and radiant skin represent inner wellness. I focus on comprehensive testing to customize therapeutic protocols that resolve underlying causes.'
  }
];
