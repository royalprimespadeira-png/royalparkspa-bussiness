export type ServiceCategory =
  | 'Signature Massages'
  | 'Therapeutic Bodywork'
  | 'Holistic Therapies'
  | 'Hammam & Bath Rituals'
  | 'Body Scrubs & Wraps'
  | 'Facial & Skin Wellness'
  | 'Couples & VIP'
  | 'Spa Facilities';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface SpaService {
  id: number;
  slug: string;
  name: string;
  category: ServiceCategory;
  /** Populate only when verified durations are configured; left undefined so nothing is fabricated. */
  duration?: string;
  /** Populate only when verified ratings exist; left undefined so nothing is fabricated. */
  rating?: number;
  shortDescription: string;
  overview: string;
  whatToExpect: string[];
  preparationNote: string;
  image: string;
  imageAlt: string;
  faqs: ServiceFAQ[];
}

export const SERVICE_CATEGORIES: Array<'All Services' | ServiceCategory> = [
  'All Services',
  'Signature Massages',
  'Therapeutic Bodywork',
  'Holistic Therapies',
  'Hammam & Bath Rituals',
  'Body Scrubs & Wraps',
  'Facial & Skin Wellness',
  'Couples & VIP',
  'Spa Facilities',
];

export const SPA_SERVICES: SpaService[] = [
  {
    id: 1,
    slug: 'swedish-relaxation-massage',
    name: 'Swedish Relaxation Massage',
    category: 'Signature Massages',
    shortDescription:
      'Long, flowing strokes and gentle rhythmic kneading tailored to ease everyday tension and encourage calm rest.',
    overview:
      'Our Swedish Relaxation Massage at Royal Park Spa in Port Saeed, Deira is centered on smooth, unhurried full-body strokes paired with light-to-medium pressure. Designed as a welcoming introduction to tranquil spa care, the session focuses on settling busy thoughts and promoting overall physical ease in a quiet private suite.',
    whatToExpect: [
      'Private consultation on comfort preferences and pressure level before beginning',
      'Continuous gliding and kneading strokes across the back, shoulders, arms, and legs',
      'Warm unscented or lightly botanical carrier oils selected for skin comfort',
      'Quiet rest period after the session with warm herbal refreshment',
    ],
    preparationNote:
      'Share any preferred focus areas or sensitivity notes with your therapist before your treatment begins so pressure remains completely comfortable.',
    image: '/images/services/1.webp',
    imageAlt: 'Portrait image for Swedish Relaxation Massage at Royal Park Spa',
    faqs: [
      {
        question: 'Is Swedish Relaxation Massage suitable for first-time spa guests?',
        answer:
          'Yes. Its smooth tempo and adaptable light-to-medium pressure make it one of the most approachable wellness treatments for first-time visitors in Deira.',
      },
      {
        question: 'Can pressure be adjusted during the session?',
        answer:
          'Certainly. Your therapist checks in at the start and welcomes feedback at any point so the session matches your personal comfort.',
      },
    ],
  },
  {
    id: 2,
    slug: 'aromatherapy-wellness-massage',
    name: 'Aromatherapy Wellness Massage',
    category: 'Signature Massages',
    shortDescription:
      'Gentle full-body bodywork paired with fragrant botanical oil blends chosen to soothe the senses and quiet the mind.',
    overview:
      'Combining soothing touch with curated aromatic plant essences, the Aromatherapy Wellness Massage invites unhurried calm in the heart of Deira, Dubai. Guests choose from calming lavender, bright citrus, or warm woody notes that harmonize with slow, flowing massage movements.',
    whatToExpect: [
      'Selection of a preferred botanical aroma blend prior to the treatment',
      'Slow, enveloping strokes designed to support deep relaxation',
      'Balanced attention across upper shoulders, lower back, and tired limbs',
      'Peaceful candlelit ambience inside our private Port Saeed treatment rooms',
    ],
    preparationNote:
      'Let our reception or therapist know if you have any fragrance sensitivities so we can tailor or keep your oil blend subtle.',
    image: '/images/services/2.webp',
    imageAlt: 'Portrait image for Aromatherapy Wellness Massage at Royal Park Spa',
    faqs: [
      {
        question: 'How are the aromatic oils chosen?',
        answer:
          'Before your session, your therapist introduces available botanical blends so you can select the scent profile that feels most comforting to you.',
      },
      {
        question: 'How do I check available session lengths?',
        answer:
          'Contact our Deira reception directly via WhatsApp or phone and we will confirm all available session durations and timings.',
      },
    ],
  },
  {
    id: 3,
    slug: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    category: 'Therapeutic Bodywork',
    shortDescription:
      'Measured, deliberate pressure targeting deeper muscular tightness in the back, shoulders, and legs after long days.',
    overview:
      'Crafted for guests who prefer firmer, more focused bodywork, our Deep Tissue Massage employs slow, deliberate techniques to address stubborn areas of everyday stiffness. Ideal following travel, desk work, or active routines in Dubai, the session stays grounded in attentive communication and measured pacing.',
    whatToExpect: [
      'Targeted intake discussion to locate areas of persistent tightness',
      'Slow, firm strokes applied gradually as surface muscles relax',
      'Focused attention on shoulders, upper back, lower back, and calves',
      'Paced breathing guidance to keep firmer pressure comfortable throughout',
    ],
    preparationNote:
      'Hydrate well before and after your session, and let your therapist know immediately if any area requires lighter pressure.',
    image: '/images/services/3.webp',
    imageAlt: 'Portrait image for Deep Tissue Massage at Royal Park Spa',
    faqs: [
      {
        question: 'How firm is a Deep Tissue Massage?',
        answer:
          'Pressure is firmer than a classic relaxation massage, yet always tailored to your individual tolerance so the experience remains restorative rather than uncomfortable.',
      },
      {
        question: 'Can I focus only on my back and shoulders?',
        answer:
          'Yes. You can ask your therapist to concentrate extra time on specific areas of tension during your pre-session briefing.',
      },
    ],
  },
  {
    id: 4,
    slug: 'balinese-traditional-massage',
    name: 'Balinese Traditional Massage',
    category: 'Signature Massages',
    shortDescription:
      'An enveloping island-inspired ritual weaving gentle stretching, palm pressure, and rhythmic long strokes.',
    overview:
      'Rooted in time-honored Indonesian wellness traditions, the Balinese Traditional Massage blends flowing palm work, gentle acupressure, and light stretching into a harmonious full-body rhythm. Performed with warmed botanical oil, it leaves the body feeling grounded, unhurried, and renewed.',
    whatToExpect: [
      'Gentle dry palm-compression opening sequence to settle the body',
      'Long, continuous strokes paired with subtle skin rolling and gentle stretching',
      'Aromatic oil warmth that nourishes skin while easing everyday fatigue',
      'Unhurried transition back to our calm relaxation lounge',
    ],
    preparationNote:
      'Arrive a few minutes early to enjoy a quiet moment before stepping into your treatment suite.',
    image: '/images/services/4.webp',
    imageAlt: 'Portrait image for Balinese Traditional Massage at Royal Park Spa',
    faqs: [
      {
        question: 'What distinguishes Balinese massage from Swedish massage?',
        answer:
          'Balinese massage incorporates a blend of gentle acupressure, rhythmic palm pressure, and light stretching alongside flowing oil strokes.',
      },
      {
        question: 'Is Balinese massage suitable for medium pressure preferences?',
        answer:
          'Yes. It naturally suits medium pressure and can be softened or deepened based on your preference.',
      },
    ],
  },
  {
    id: 5,
    slug: 'thai-herbal-compress-therapy',
    name: 'Thai Traditional & Herbal Therapy',
    category: 'Therapeutic Bodywork',
    shortDescription:
      'Assisted rhythmic stretching combined with comforting warmth and rhythmic compression to encourage ease of movement.',
    overview:
      'Inspired by classic Thai bodywork practices, this session pairs guided, comfortable stretching with rhythmic palm and thumb pressure along the body’s natural lines of tension. It is well suited for travelers and busy professionals in Deira looking to feel looser, lighter, and refreshed.',
    whatToExpect: [
      'Comfortable loose spa attire provided when preferred for dry stretching work',
      'Assisted, unhurried stretching adapted to your natural range of motion',
      'Rhythmic compression along the legs, back, arms, and shoulders',
      'Option to incorporate gentle warmth for added relaxation',
    ],
    preparationNote:
      'Inform your therapist about your flexibility comfort and any joints you prefer to keep rested during stretching.',
    image: '/images/services/5.webp',
    imageAlt: 'Portrait image for Thai Traditional and Herbal Therapy at Royal Park Spa',
    faqs: [
      {
        question: 'Do I need to be very flexible for Thai bodywork?',
        answer:
          'Not at all. Every stretch is guided gently and adapted strictly to your personal comfort level.',
      },
      {
        question: 'Does this session use massage oil?',
        answer:
          'Traditional Thai bodywork is typically performed without heavy oil, though your therapist can tailor elements based on what feels most comfortable for you.',
      },
    ],
  },
  {
    id: 6,
    slug: 'hot-stone-relaxation-therapy',
    name: 'Hot Stone Relaxation Therapy',
    category: 'Holistic Therapies',
    shortDescription:
      'Smooth, warmed basalt stones glide slowly across tense muscles to impart deep, comforting warmth and stillness.',
    overview:
      'Our Hot Stone Relaxation Therapy pairs hand-selected, smoothly polished basalt stones warmed to a soothing temperature with flowing oil massage. The steady heat gently softens surface stiffness while encouraging a deeply restful state throughout your visit in Port Saeed.',
    whatToExpect: [
      'Careful temperature check to ensure stones feel pleasantly warm on the skin',
      'Smooth gliding stone strokes along the spine, shoulders, and legs',
      'Resting warm stones placed comfortably to radiate gentle calm',
      'Seamless transition between warm stone work and soothing manual strokes',
    ],
    preparationNote:
      'Let your therapist know your preferred warmth level right away; stone temperature is continuously monitored for comfort.',
    image: '/images/services/6.webp',
    imageAlt: 'Portrait image for Hot Stone Relaxation Therapy at Royal Park Spa',
    faqs: [
      {
        question: 'Are the stones ever too hot on the skin?',
        answer:
          'No. Stones are carefully tested beforehand and always checked with you first so the warmth feels gentle and soothing.',
      },
      {
        question: 'Can hot stone therapy be booked on the same day?',
        answer:
          'Same-day requests depend on suite and stone preparation availability. Message us on WhatsApp so our team can confirm promptly.',
      },
    ],
  },
  {
    id: 7,
    slug: 'four-hands-synchronized-massage',
    name: 'Four-Hands Synchronized Massage',
    category: 'Signature Massages',
    shortDescription:
      'Two spa therapists work in calm, mirrored harmony to deliver an enveloping, deeply immersive relaxation experience.',
    overview:
      'Designed as an indulgent signature treatment at Royal Park Spa, the Four-Hands Synchronized Massage brings together two coordinated therapists moving in smooth, balanced rhythm across both sides of the body. The mirrored cadence gently quiets the mind and creates an unmistakable sense of serenity.',
    whatToExpect: [
      'Coordinated consultation with both assigned wellness therapists',
      'Mirrored full-body strokes flowing in steady, unhurried symmetry',
      'Even pressure calibration across upper and lower body simultaneously',
      'Quiet post-session unwind in our tranquil Port Saeed environment',
    ],
    preparationNote:
      'Because two therapists are dedicated to this session, we recommend enquiring ahead via WhatsApp or phone to reserve your preferred time.',
    image: '/images/services/7.webp',
    imageAlt: 'Portrait image for Four-Hands Synchronized Massage at Royal Park Spa',
    faqs: [
      {
        question: 'Should I book Four-Hands Massage in advance?',
        answer:
          'Advance enquiry is recommended so our reception can schedule two therapists together at your preferred time.',
      },
      {
        question: 'What pressure level is used during Four-Hands Massage?',
        answer:
          'Both therapists align their pace and pressure to match your preference, from light relaxation to medium restorative touch.',
      },
    ],
  },
  {
    id: 8,
    slug: 'back-neck-shoulder-relief',
    name: 'Back, Neck & Shoulder Relief',
    category: 'Therapeutic Bodywork',
    shortDescription:
      'A focused upper-body session dedicated to releasing everyday tension held across the shoulders, neck, and upper back.',
    overview:
      'Tailored for busy schedules, long flights, and hours spent at a desk, our Back, Neck & Shoulder Relief treatment concentrates attentive bodywork where tension gathers most. Every minute is devoted to easing tightness through steady, comforting strokes.',
    whatToExpect: [
      'Brief check-in focusing on posture and upper-body tightness',
      'Concentrated massage across the trapezius, shoulder blades, neck, and spine',
      'Smooth oil work paired with gentle slow holds to ease stiffness',
      'Refreshing finish leaving your upper body feeling noticeably lighter',
    ],
    preparationNote:
      'An ideal choice when you are visiting Deira with limited time and want targeted upper-body comfort.',
    image: '/images/services/8.webp',
    imageAlt: 'Portrait image for Back, Neck and Shoulder Relief at Royal Park Spa',
    faqs: [
      {
        question: 'Is this treatment good for travelers arriving in Dubai?',
        answer:
          'Yes. Its focused upper-body approach is popular among hotel guests and travelers looking to unwind quickly after a flight.',
      },
      {
        question: 'Can I combine this with a foot or scalp session?',
        answer:
          'Yes. Ask our team on WhatsApp or by phone to arrange paired sessions based on availability.',
      },
    ],
  },
  {
    id: 9,
    slug: 'foot-reflexology-session',
    name: 'Foot Reflexology Session',
    category: 'Holistic Therapies',
    shortDescription:
      'Restorative pressure-point work across the soles, arches, and lower legs to soothe tired feet and restore balance.',
    overview:
      'Following a day exploring Dubai or standing on your feet, our Foot Reflexology Session offers grounded relief. Using mindful thumb pressure and soothing strokes from the toes to the calves, this session brings calm comfort to overworked feet.',
    whatToExpect: [
      'Refreshing warm towel cleanse to prepare the feet',
      'Attentive rhythmic pressure across arches, heels, and toe points',
      'Soothing lotion massage along the ankles and lower calves',
      'Relaxed reclining comfort in a quiet, serene suite',
    ],
    preparationNote:
      'Share whether you prefer gentle soothing strokes or firmer thumb pressure across the soles.',
    image: '/images/services/9.webp',
    imageAlt: 'Portrait image for Foot Reflexology Session at Royal Park Spa',
    faqs: [
      {
        question: 'Do I need to undress for a Foot Reflexology Session?',
        answer:
          'Only footwear and socks are removed; comfortable access up to the lower knees is all that is needed.',
      },
      {
        question: 'Can reflexology be paired with a full-body massage?',
        answer:
          'Yes, many guests enjoy pairing foot reflexology with a back or full-body treatment. Contact us to check combined availability.',
      },
    ],
  },
  {
    id: 10,
    slug: 'head-scalp-calm-ritual',
    name: 'Head & Scalp Calm Ritual',
    category: 'Holistic Therapies',
    shortDescription:
      'Gentle fingertip massage across the scalp, temples, and neckline to quiet mental fatigue and invite serenity.',
    overview:
      'Designed to soothe tension carried around the temples, crown, and base of the neck, the Head & Scalp Calm Ritual uses unhurried circular fingertip movements with optional light nourishing oil. It is a deeply peaceful pause from the pace of the city.',
    whatToExpect: [
      'Choice of dry scalp massage or lightly warmed nourishing botanical oil',
      'Slow rhythmic fingertip strokes over the temples, crown, and nape',
      'Gentle shoulder and upper-neck unwinding to release subtle strain',
      'Quiet ambient lighting that encourages deep mental stillness',
    ],
    preparationNote:
      'Let your therapist know beforehand if you prefer a dry ritual without oil in your hair.',
    image: '/images/services/10.webp',
    imageAlt: 'Portrait image for Head and Scalp Calm Ritual at Royal Park Spa',
    faqs: [
      {
        question: 'Can I request the scalp ritual without oil?',
        answer:
          'Yes. You may choose either a dry soothing scalp massage or a lightly oiled session according to your preference.',
      },
      {
        question: 'Is it suitable during a short daytime break?',
        answer:
          'Yes, it is a calm, convenient treatment for unwinding during a busy workday in Deira.',
      },
    ],
  },
  {
    id: 11,
    slug: 'traditional-moroccan-hammam',
    name: 'Traditional Moroccan Hammam',
    category: 'Hammam & Bath Rituals',
    shortDescription:
      'An authentic warm marble cleansing ritual with aromatic black soap, gentle kessa exfoliation, and soothing steam.',
    overview:
      'Step into our warm stone chamber for the Traditional Moroccan Hammam—a cherished cleansing and renewal ceremony. Gentle steam softens the skin before traditional olive-based black soap and careful kessa glove exfoliation leave your body feeling deeply cleansed, smooth, and luminous.',
    whatToExpect: [
      'Warm steam acclimatization inside our tranquil stone hammam chamber',
      'Application of rich traditional Moroccan black soap',
      'Thorough yet comfortable kessa exfoliation to refresh skin texture',
      'Warm water rinse followed by a restful moment in our lounge',
    ],
    preparationNote:
      'Hydrate well before your hammam visit and inform your therapist of any sensitive skin areas prior to exfoliation.',
    image: '/images/services/11.webp',
    imageAlt: 'Portrait image for Traditional Moroccan Hammam at Royal Park Spa',
    faqs: [
      {
        question: 'What should I bring for a Moroccan Hammam?',
        answer:
          'Towels and essential spa linens are provided at the spa. Our reception team can share any additional preparation advice when you book.',
      },
      {
        question: 'Can I pair a Moroccan Hammam with a relaxation massage?',
        answer:
          'Yes. Many guests follow their hammam cleansing ritual with a soothing oil massage for a complete wellness experience.',
      },
    ],
  },
  {
    id: 12,
    slug: 'royal-turkish-bath-ritual',
    name: 'Royal Turkish Bath Ritual',
    category: 'Hammam & Bath Rituals',
    shortDescription:
      'Enveloping warm steam, cloud-like foam cleansing, and gentle exfoliation on heated marble for head-to-toe renewal.',
    overview:
      'Inspired by historic Anatolian bathing heritage, our Royal Turkish Bath Ritual surrounds you in warm marble comfort and billows of airy, fragrant foam. Gentle exfoliation and soothing foam bodywork combine to leave skin feeling soft, refreshed, and deeply relaxed.',
    whatToExpect: [
      'Warm stone chamber preparation with gentle enveloping steam',
      'Traditional exfoliation followed by lavish warm foam cleansing',
      'Soothing rhythmic foam massage across the shoulders, back, and limbs',
      'Refreshing warm-to-cool rinse to leave you feeling revitalized',
    ],
    preparationNote:
      'Avoid heavy skincare products immediately prior to your visit so the cleansing ritual performs smoothly.',
    image: '/images/services/12.webp',
    imageAlt: 'Portrait image for Royal Turkish Bath Ritual at Royal Park Spa',
    faqs: [
      {
        question: 'How does the Turkish Bath differ from the Moroccan Hammam?',
        answer:
          'While both celebrate warm steam and thorough cleansing, the Turkish Bath places special emphasis on a plush, cloud-like foam wash and soothing foam massage.',
      },
      {
        question: 'How do I book the Royal Turkish Bath Ritual?',
        answer:
          'Reach out via WhatsApp or call +971 58 101 3435 so our team can prepare the heated hammam suite ahead of your arrival.',
      },
    ],
  },
  {
    id: 13,
    slug: 'botanical-salt-body-polish',
    name: 'Botanical Salt Body Polish',
    category: 'Body Scrubs & Wraps',
    shortDescription:
      'Fine mineral salts infused with nourishing botanical oils gently buff away dullness to reveal supple, radiant skin.',
    overview:
      'Our Botanical Salt Body Polish refreshes tired, dry skin using finely milled mineral exfoliants suspended in rich plant oils. Performed with attentive, rhythmic circular strokes, this body treatment leaves skin noticeably smoother, hydrated, and softly scented.',
    whatToExpect: [
      'Gentle full-body exfoliation using fine botanical salt blend',
      'Attentive pressure adjusted for delicate skin zones',
      'Warm rinse to remove mineral grains cleanly',
      'Finishing veil of light nourishing body hydration',
    ],
    preparationNote:
      'We recommend waiting 24 hours after shaving before scheduling a mineral salt polish for maximum skin comfort.',
    image: '/images/services/13.webp',
    imageAlt: 'Portrait image for Botanical Salt Body Polish at Royal Park Spa',
    faqs: [
      {
        question: 'Is the body polish gentle enough for dry skin?',
        answer:
          'Yes. The fine mineral grain is cushioned in nourishing plant oils, and pressure is adjusted carefully to keep skin comfortable.',
      },
      {
        question: 'Can I enjoy a massage right after a body polish?',
        answer:
          'Yes, exfoliation prepares the skin beautifully for a follow-up aromatherapy or Swedish massage.',
      },
    ],
  },
  {
    id: 14,
    slug: 'nourishing-clay-body-wrap',
    name: 'Nourishing Clay Body Wrap',
    category: 'Body Scrubs & Wraps',
    shortDescription:
      'A cocooning mineral-rich clay veil that pampers and conditions the skin while you rest in peaceful warmth.',
    overview:
      'Designed as a quiet cocoon of restorative skin care, the Nourishing Clay Body Wrap envelops the body in smooth, mineral-rich natural clay. As the wrap settles comfortably in a warm embrace, a gentle scalp or foot touch keeps you wholly relaxed from start to finish.',
    whatToExpect: [
      'Even application of warmed, velvety botanical clay across the body',
      'Cozy linen cocoon allowing you to rest undisturbed in calm quiet',
      'Soothing temple or scalp touch while the mineral veil works',
      'Warm cleansing rinse followed by silky moisturizing finish',
    ],
    preparationNote:
      'Wear loose, comfortable clothing for your visit so you can leave feeling wholly unhurried and refreshed.',
    image: '/images/services/14.webp',
    imageAlt: 'Portrait image for Nourishing Clay Body Wrap at Royal Park Spa',
    faqs: [
      {
        question: 'What happens while I am wrapped in the clay cocoon?',
        answer:
          'You rest comfortably on a warm treatment table while your therapist provides gentle, calming head or neck relaxation if desired.',
      },
      {
        question: 'How can I enquire about pairing a scrub and wrap?',
        answer:
          'Message our team on WhatsApp and we will happily recommend a smooth sequence based on suite availability.',
      },
    ],
  },
  {
    id: 15,
    slug: 'rejuvenating-botanical-facial',
    name: 'Rejuvenating Botanical Facial',
    category: 'Facial & Skin Wellness',
    shortDescription:
      'Gentle cleansing, botanical hydration, and soothing facial massage crafted to leave skin calm, supple, and refreshed.',
    overview:
      'Our Rejuvenating Botanical Facial focuses on comforting, non-invasive skin wellness tailored to everyday urban fatigue. Beginning with a soft cleanse and gentle mask, the ritual incorporates rhythmic facial massage to leave your complexion looking rested, hydrated, and naturally luminous.',
    whatToExpect: [
      'Gentle surface cleanse and consultation on your skin comfort preferences',
      'Application of soothing botanical serums and hydrating mask',
      'Unhurried facial, neck, and décolletage massage with smooth touch',
      'Balancing finishing moisturizer leaving a fresh, calm glow',
    ],
    preparationNote:
      'Please inform your specialist of any skincare sensitivities or ingredients you prefer to avoid before starting.',
    image: '/images/services/1.webp',
    imageAlt: 'Portrait image for Rejuvenating Botanical Facial at Royal Park Spa',
    faqs: [
      {
        question: 'Is this a relaxing wellness facial rather than a clinical procedure?',
        answer:
          'Yes. Our Rejuvenating Botanical Facial is a gentle, non-medical spa wellness treatment focused on hydration, comfort, and relaxation.',
      },
      {
        question: 'Is the facial suitable for both men and women?',
        answer:
          'Yes. Products and techniques are adapted comfortably to each guest’s individual skin preferences.',
      },
    ],
  },
  {
    id: 16,
    slug: 'private-couples-sanctuary-ritual',
    name: 'Private Couples Sanctuary Ritual',
    category: 'Couples & VIP',
    shortDescription:
      'Share an unhurried side-by-side massage experience inside our serene candlelit couples suite in Deira, Dubai.',
    overview:
      'Created for quiet moments shared together, our Private Couples Sanctuary Ritual welcomes two guests into a dedicated twin-table suite framed by soft drapery and warm candlelight. Each guest chooses their preferred massage style and pressure while enjoying side-by-side tranquility at The Park Hotel.',
    whatToExpect: [
      'Private twin-bed luxury suite reserved exclusively for two guests',
      'Individualized pressure and oil selection tailored to each person',
      'Two dedicated therapists performing synchronized side-by-side treatments',
      'Unhurried post-treatment relaxation in a peaceful, intimate atmosphere',
    ],
    preparationNote:
      'Because our couples suite is reserved exclusively for each pair, please enquire ahead via WhatsApp or phone to secure your desired time.',
    image: '/images/services/2.webp',
    imageAlt: 'Portrait image for Private Couples Sanctuary Ritual at Royal Park Spa',
    faqs: [
      {
        question: 'Can each guest select a different massage pressure?',
        answer:
          'Yes. Each therapist tailors pressure and focus areas individually so both guests enjoy their ideal experience.',
      },
      {
        question: 'How far in advance should we book the Private Couples Sanctuary Ritual?',
        answer:
          'We recommend messaging us on WhatsApp or calling ahead so we can reserve the couples suite and two therapists together.',
      },
    ],
  },
  {
    id: 17,
    slug: 'nuru-massage',
    name: 'Nuru Massage',
    category: 'Signature Massages',
    shortDescription:
      'A slow, oil-based full-body relaxation massage with flowing strokes and pressure tailored to your comfort.',
    overview:
      'Nuru Massage at Royal Park Spa is offered as a professional, non-sexual wellness service. This oil-based full-body session uses smooth, flowing massage strokes in a calm private room, with pressure and focus areas adjusted during a comfort-first consultation. Contact reception to confirm available therapists, timings, and booking requirements.',
    whatToExpect: [
      'A consultation about pressure, comfort, and preferred focus areas',
      'A flowing oil massage paced to your relaxation preference',
      'Check-ins during the session so pressure remains comfortable',
      'A quiet moment to rest after the treatment',
    ],
    preparationNote:
      'Please tell reception or your therapist about oil sensitivities, comfort preferences, and any areas to avoid before your session.',
    image: '/images/services/1.webp',
    imageAlt: 'Portrait image for Nuru Massage at Royal Park Spa',
    faqs: [
      {
        question: 'How is Nuru Massage offered at Royal Park Spa?',
        answer:
          'It is a professional, non-sexual oil-based wellness massage focused on relaxation and guest comfort.',
      },
      {
        question: 'How do I confirm availability?',
        answer:
          'Message or call reception to confirm therapist availability, session timings, and booking details.',
      },
    ],
  },
  {
    id: 18,
    slug: 'female-to-male-massage',
    name: 'Female-to-Male Massage',
    category: 'Signature Massages',
    shortDescription:
      'Professional massage appointments for male guests who prefer a female therapist; availability is confirmed before booking.',
    overview:
      'Female-to-Male Massage at Royal Park Spa is a professional wellness appointment for male guests who request a female therapist. Reception confirms therapist availability and the selected treatment before booking. Pressure and focus areas are discussed with the therapist, and all sessions remain within professional, non-sexual spa care.',
    whatToExpect: [
      'Reception confirmation of female therapist availability before booking',
      'A brief consultation about treatment style and comfort preferences',
      'Professional massage techniques tailored to the guest’s chosen pressure',
      'A private, respectful treatment in a calm spa setting',
    ],
    preparationNote:
      'Contact reception in advance to request a female therapist and confirm the available massage types and appointment times.',
    image: '/images/services/2.webp',
    imageAlt: 'Portrait image for Female-to-Male Massage at Royal Park Spa',
    faqs: [
      {
        question: 'Can male guests request a female therapist?',
        answer:
          'Yes. Male guests can request a female therapist, and reception will confirm availability before the appointment is booked.',
      },
      {
        question: 'What kind of service is provided?',
        answer:
          'This is a professional, non-sexual spa wellness massage. Treatment style and pressure are confirmed with the guest.',
      },
    ],
  },
  {
    id: 19,
    slug: 'jacuzzi-relaxation-session',
    name: 'Jacuzzi Relaxation Session',
    category: 'Spa Facilities',
    shortDescription:
      'Unwind with Jacuzzi access at Royal Park Spa; ask reception to confirm availability and booking options.',
    overview:
      'The Jacuzzi Relaxation Session gives guests a chance to unwind with Jacuzzi access at Royal Park Spa in Deira. Contact reception to confirm current availability, session timings, and whether access can be booked on its own or alongside a treatment.',
    whatToExpect: [
      'Confirm Jacuzzi availability and booking options with reception',
      'Ask the team about current access timings before your visit',
      'Follow the facility guidance shared by spa staff',
    ],
    preparationNote:
      'Please contact reception before visiting to confirm access, timings, and any facility requirements.',
    image: '/images/services/3.webp',
    imageAlt: 'Female portrait representing Jacuzzi Relaxation Session at Royal Park Spa',
    faqs: [
      {
        question: 'Can I book Jacuzzi access on its own?',
        answer:
          'Please check with reception, who can confirm whether standalone access or a treatment combination is available.',
      },
      {
        question: 'Do I need to reserve a time?',
        answer:
          'Contact reception to confirm current availability and reserve a suitable time before your visit.',
      },
    ],
  },
  {
    id: 20,
    slug: 'shiatsu-pressure-point-massage',
    name: 'Shiatsu Pressure Point Massage',
    category: 'Holistic Therapies',
    shortDescription:
      'A Japanese-inspired wellness massage using measured palm and finger pressure with a calm, unhurried rhythm.',
    overview:
      'Shiatsu Pressure Point Massage at Royal Park Spa offers a quiet, comfort-led wellness session inspired by traditional Japanese bodywork. Your therapist uses measured pressure and a steady pace, adjusting the approach to your preferences. Contact reception to confirm current therapist availability and booking details.',
    whatToExpect: [
      'A brief conversation about comfort preferences and areas to focus on',
      'Measured palm and finger pressure delivered in a calm sequence',
      'Pressure and pacing adjusted throughout the session to your comfort',
      'A quiet moment to rest after the treatment',
    ],
    preparationNote:
      'Please share any pressure preferences or areas you would like the therapist to avoid before the session begins.',
    image: '/images/services/5.webp',
    imageAlt: 'Female portrait representing Shiatsu Pressure Point Massage at Royal Park Spa',
    faqs: [
      {
        question: 'Can the pressure be adjusted during Shiatsu massage?',
        answer:
          'Yes. Let your therapist know what feels comfortable, and the pressure and pace can be adjusted during the session.',
      },
      {
        question: 'Is Shiatsu a medical treatment?',
        answer:
          'No. This is a professional spa wellness experience focused on relaxation, not a medical treatment or substitute for medical care.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): SpaService | undefined {
  return SPA_SERVICES.find((service) => service.slug === slug);
}

export function getRelatedServices(currentSlug: string, count = 4): SpaService[] {
  const current = getServiceBySlug(currentSlug);
  const others = SPA_SERVICES.filter((service) => service.slug !== currentSlug);
  if (!current) return others.slice(0, count);

  const sameCategory = others.filter((service) => service.category === current.category);
  const differentCategory = others.filter((service) => service.category !== current.category);
  return [...sameCategory, ...differentCategory].slice(0, count);
}
