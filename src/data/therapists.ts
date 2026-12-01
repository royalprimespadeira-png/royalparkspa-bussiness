export interface TherapistProfile {
  id: string;
  /** Populate with real verified therapist name when supplied. */
  name?: string;
  /** Professional discipline role displayed clearly when individual name is not yet configured. */
  professionalTitle: string;
  specialtyFocus: string;
  /** Optional fields strictly populated only when verified details are provided. */
  image?: string;
  imageAlt?: string;
  experience?: string;
  languages?: string[];
  qualifications?: string[];
  availability?: string;
  shortDescription: string;
  whatsappInquiryLabel: string;
}

/**
 * Therapist data structure ready for verified team profiles.
 * Personal names, experience years, languages, qualifications, availability, and portraits
 * are intentionally left unpopulated until verified details are provided—no fabricated credentials.
 */
export const THERAPISTS: TherapistProfile[] = [
  {
    id: 'relaxation-aromatherapy-specialist',
    professionalTitle: 'Relaxation & Aromatherapy Therapist',
    specialtyFocus: 'Swedish, Aromatherapy & Balinese Sessions',
    image: '/images/therapists/1.png',
    imageAlt: 'Relaxation and aromatherapy therapist portrait at Royal Park Spa',
    shortDescription:
      'Dedicated to calm, unhurried full-body treatments using gentle rhythmic strokes and botanical oil pairings tailored to guest comfort.',
    whatsappInquiryLabel: 'Relaxation & Aromatherapy Therapist',
  },
  {
    id: 'therapeutic-bodywork-specialist',
    professionalTitle: 'Therapeutic Bodywork Therapist',
    specialtyFocus: 'Deep Tissue, Thai Bodywork & Upper-Body Relief',
    image: '/images/therapists/2.png',
    imageAlt: 'Therapeutic bodywork therapist portrait at Royal Park Spa',
    shortDescription:
      'Focused on measured, attentive bodywork designed to ease everyday shoulder, neck, and lower-back tightness at a comfortable pace.',
    whatsappInquiryLabel: 'Therapeutic Bodywork Therapist',
  },
  {
    id: 'hammam-body-ritual-specialist',
    professionalTitle: 'Hammam & Body Ritual Specialist',
    specialtyFocus: 'Moroccan Hammam, Turkish Bath & Body Polish',
    image: '/images/therapists/3.png',
    imageAlt: 'Hammam and body ritual specialist portrait at Royal Park Spa',
    shortDescription:
      'Attentive host for traditional warm-marble cleansing ceremonies, gentle exfoliation, and cocooning mineral clay body wraps.',
    whatsappInquiryLabel: 'Hammam & Body Ritual Specialist',
  },
  {
    id: 'facial-holistic-wellness-specialist',
    professionalTitle: 'Facial & Holistic Wellness Specialist',
    specialtyFocus: 'Botanical Facials, Reflexology & Hot Stone Calm',
    image: '/images/therapists/4.png',
    imageAlt: 'Facial and holistic wellness specialist portrait at Royal Park Spa',
    shortDescription:
      'Committed to serene, restorative facial care, soothing scalp rituals, and grounding hot stone and foot reflexology sessions.',
    whatsappInquiryLabel: 'Facial & Holistic Wellness Specialist',
  },
];
