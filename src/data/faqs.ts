export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const SPA_FAQS: FAQItem[] = [
  {
    id: 'location',
    question: 'Where is the spa located?',
    answer:
      'Royal Park Spa is located at The Park Hotel, 27 Street, Road, Port Saeed, Deira, United Arab Emirates—conveniently accessible for residents, visitors, and hotel guests in Deira, Dubai.',
  },
  {
    id: 'booking',
    question: 'How can I book an appointment?',
    answer:
      'You can book directly by messaging our reception on WhatsApp at +971 58 101 3435, calling us directly on +971 58 101 3435, or preparing your enquiry through our contact section to send via WhatsApp.',
  },
  {
    id: 'contact',
    question: 'How can I contact the spa?',
    answer:
      'Reach our team by phone or WhatsApp at +971 58 101 3435, or send an email to info.royalparkspa@gmail.com. You may also visit our reception at The Park Hotel in Port Saeed, Deira.',
  },
  {
    id: 'services',
    question: 'What services are available?',
    answer:
      'We offer 19 professional spa treatments, including Swedish, Aromatherapy, Balinese, Deep Tissue, Thai, Hot Stone, Nuru, Female-to-Male, and Shiatsu massages, plus Back, Neck & Shoulder Relief, Foot Reflexology, Head & Scalp rituals, Moroccan Hammam, Turkish Bath, body treatments, Botanical Facial care, and our Private Couples Sanctuary Ritual. Jacuzzi relaxation is also available; contact reception to confirm current availability.',
  },
  {
    id: 'duration',
    question: 'How long are the treatments?',
    answer:
      'Available session durations vary depending on the chosen treatment and your personal wellness preferences. Please message us on WhatsApp or call +971 58 101 3435 and our team will confirm current session options for your preferred service.',
  },
  {
    id: 'therapist',
    question: 'Can I request a specific therapist?',
    answer:
      'Yes. When booking via WhatsApp or phone, you are welcome to share any therapist or treatment-style preferences so our reception team can accommodate your request based on availability.',
  },
  {
    id: 'before-visiting',
    question: 'What should I know before visiting?',
    answer:
      'We recommend contacting us in advance to confirm appointment availability, arriving a few minutes before your session to unwind calmly, and letting your therapist know any pressure, temperature, or fragrance preferences before your treatment begins.',
  },
  {
    id: 'opening-hours',
    question: 'What are the opening hours?',
    answer:
      'Current opening hours and same-day appointment slots are confirmed directly by our reception desk. Please reach out on WhatsApp or call +971 58 101 3435 before visiting so we can assist you promptly.',
  },
];
