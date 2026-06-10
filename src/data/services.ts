import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'acne-treatment',
    title: 'Acne Treatment',
    shortDescription: 'Advanced clinical therapy designed to target active acne breakouts, clear congestion, and heal underlying inflammation.',
    longDescription: 'Our medical-grade acne program goes beyond surface active breakouts to regulate sebum production, eliminate acne-causing bacteria, and accelerate cellular turnover. Combining state-of-the-art salicylic peels, blue light therapy, and custom home care, we target root causes for long-term clarity.',
    benefits: [
      'Eliminates clinical acne-causing bacteria',
      'Reduces persistent redness and painful swelling',
      'Unclogs deep sub-dermal sebaceous pores',
      'Prevents post-inflammatory hyperpigmentation (PIH)'
    ],
    duration: '45 - 60 mins',
    suitability: 'Active acne breakouts, congested skin, oily, and acne-prone skin types.',
    iconName: 'ShieldAlert'
  },
  {
    id: 'pigmentation-treatment',
    title: 'Pigmentation Treatment',
    shortDescription: 'Advanced laser and medical solutions targeting melasma, dark spots, and stubborn sun-damaged surfaces.',
    longDescription: 'Utilizing premium Q-Switched lasers and medical pigment-correcting peels, we selectively break down excess melanin deposits. This high-precision treatment gently diminishes hormonal melasma, age spots, and sun spots, restoring overall luminous uniformity to your complexion.',
    benefits: [
      'Targets melasma and deep epidermal spots',
      'Fades dark acne scars and age pigmentation',
      'Promotes highly uniform skin tone uniformity',
      'Safe, certified high-precision technology'
    ],
    duration: '30 - 45 mins',
    suitability: 'Uneven skin tone, sun spots, age spots, and hormonal melasma.',
    iconName: 'Sparkles'
  },
  {
    id: 'laser-hair-removal',
    title: 'Laser Hair Removal',
    shortDescription: 'Pain-free premium laser technology for permanent, smooth, and stubble-free skin on all body areas.',
    longDescription: 'Experience gold-standard hair reduction with our cooling-assisted triple wavelength laser. It penetrates deep into hair follicles to destroy growth structures without harming surrounding tissues, offering a comfortable experience with long-lasting silkiness.',
    benefits: [
      'Comfortable dual-cooling sapphire tip tech',
      'Virtually pain-free across all body segments',
      'Eliminates annoying incoming ingrown hair loops',
      'Noticeably smoother skin from session one'
    ],
    duration: '15 - 60 mins',
    suitability: 'All hair types and skin textures seeking permanent hair reduction.',
    iconName: 'Sparkle'
  },
  {
    id: 'hydrafacial',
    title: 'HydraFacial',
    shortDescription: 'The premium multi-step medical facial combining deep cleansing, exfoliation, extraction, and intense hydration.',
    longDescription: 'Our signature HydraFacial uses patented vortex technology to extract impurities while simultaneously bathing the skin in rich antioxidants, hyaluronic acid, and multi-peptides. An immediate, red-carpet glow is achieved with absolutely zero downtime.',
    benefits: [
      'Instant deep extraction without irritation',
      'Drenches skin with custom protective peptides',
      'Plumps skin lines with intense hydration',
      'Restores healthy luxury dewy brightness'
    ],
    duration: '45 mins',
    suitability: 'All skin types, including sensitive skin seeking immediate glow and hydration.',
    iconName: 'Droplet'
  },
  {
    id: 'chemical-peels',
    title: 'Chemical Peels',
    shortDescription: 'Professional exfoliating solutions customized to renew, refine, and brighten skin texture.',
    longDescription: 'We offer an array of premium, precisely formulated superficial to medium chemical peels. These carefully designed solutions lift away dead superficial scale layers, stimulating accelerated collagen synthesis and unveiling pristine under-layers.',
    benefits: [
      'Refines rough skin texture and pore sizes',
      'Softens fine fine lines and surface wrinkles',
      'Brightens dulled or gray skin structures',
      'Customizable depth customized for your skin'
    ],
    duration: '30 mins',
    suitability: 'Chalky texture, fine wrinkles, superficial scar tissue, and uneven skin prep.',
    iconName: 'Flame'
  },
  {
    id: 'anti-aging',
    title: 'Anti-Aging Treatments',
    shortDescription: 'Customized clinical routines utilizing state-of-the-art energy devices and luxury injectables.',
    longDescription: 'Formulated to target volume loss, fine lines, and sagging corners. We integrate premium micro-focus ultrasound (HIFU), radiofrequency skin tightening, and custom peptide boosters to re-architect facial contours and restore youthful density.',
    benefits: [
      'Lifts jawline pathways and tightens sagging cheeks',
      'Restores lost dermal volume and suppleness',
      'Smooths out deeper expression forehead creases',
      'Boosts persistent natural collagen output'
    ],
    duration: '60 - 90 mins',
    suitability: 'Loss of firmness, fine lines, structural wrinkles, and age-related volume changes.',
    iconName: 'Activity'
  },
  {
    id: 'skin-brightening',
    title: 'Skin Brightening',
    shortDescription: 'Intense micro-nourishing and antioxidant systems to revive dull skin and promote radiance.',
    longDescription: 'Our exclusive clinical brightening program uses premium intravenous glutathione boosters alongside epidermal iontophoresis. This double-layer delivery system counters free radicals, reduces skin fatigue, and leaves your skin lit from within.',
    benefits: [
      'Subdues excessive overall skin melanin indices',
      'Provides rich full-spectrum antioxidant protection',
      'Increases cellular oxygen uptake for natural glow',
      'Deeply revitalizes dehydrated, tired faces'
    ],
    duration: '45 mins',
    suitability: 'Dull complexions, hyperpigmentation, smokers, and fatigued skin.',
    iconName: 'Sun'
  },
  {
    id: 'hair-loss-treatment',
    title: 'Hair Loss Treatment',
    shortDescription: 'Comprehensive trichology therapy to halt thinning and stimulate healthy hair follicles.',
    longDescription: 'A clinical approach to male and female pattern baldness. We conduct thorough scalp micro-scans to structure custom-tailored regimens using high-efficiency hair growth peptides, scalp microneedling, and scientific supplement routines.',
    benefits: [
      'Re-anchors weak hair roots and halts shedding',
      'Improves micro-capillary blood supply to bulbs',
      'Thickens existing fine hair shaft diameters',
      'Scientifically designed and expert-monitored'
    ],
    duration: '45 mins',
    suitability: 'Hair thinning, patches, early stages of androgenetic alopecia.',
    iconName: 'TrendingUp'
  },
  {
    id: 'prp-therapy',
    title: 'PRP Therapy',
    shortDescription: 'Platelet-Rich Plasma therapy using your own growth factors for cellular skin and hair renewal.',
    longDescription: 'A highly sought-after biological treatment. By using your own concentrated platelets loaded with premium autologous growth factors, we induce natural accelerated repairing of tissue, ideal for reversing advanced aging and promoting dense hair regrowth.',
    benefits: [
      '100% natural, direct biological therapy',
      'Drastically increases skin texture firmness',
      'Accelerates cellular and blood vessel creation',
      'Highly effective for scalp hair follicle revival'
    ],
    duration: '60 mins',
    suitability: 'Deep acne scars, scalp hair loss thinning, and premature skin aging lines.',
    iconName: 'HeartPulse'
  },
  {
    id: 'skin-allergy-treatment',
    title: 'Skin Allergy Treatment',
    shortDescription: 'Expert diagnostic patching and calming medical therapies for eczema, hives, and dermatitis.',
    longDescription: 'Under the direct care of senior dermatologists, we identify triggering allergens and configure soothing, anti-inflammatory treatment protocols to restore the fractured skin barrier, providing fast relief from eczema, psoriasis, hives, and contact allergies.',
    benefits: [
      'Swiftly relieves unbearable itching and burning',
      'Restores a broken lipid barrier structure',
      'Aids in identifying dermatitis root causes',
      'Gentle, medical-vetted hypoallergenic meds'
    ],
    duration: '30 - 45 mins',
    suitability: 'Sensitive breakouts, eczema patches, contact hives, and allergic skin conditions.',
    iconName: 'Smile'
  }
];
