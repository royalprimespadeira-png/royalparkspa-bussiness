export interface GalleryItem {
  id: string;
  title: string;
  spaceLabel: string;
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sanctuary-suite',
    title: 'Signature Treatment Sanctuary',
    spaceLabel: 'Private Suite',
    caption:
      'Sunlit travertine arches, crisp cotton linens, and serene warmth inside our private wellness rooms in Port Saeed, Deira.',
    image: '/images/hero_spa_sanctuary_1796106161796.jpg',
    alt: 'Luxury spa treatment sanctuary suite with travertine arches, walnut massage bed, and white orchids at Royal Park Spa Deira',
  },
  {
    id: 'relaxation-lounge',
    title: 'Quiet Wellness Lounge',
    spaceLabel: 'Relaxation Area',
    caption:
      'Curved cream plaster walls, warm walnut millwork, and herbal tea hospitality designed for unhurried calm before and after your treatment.',
    image: '/images/about_spa_lounge_1796106164199.jpg',
    alt: 'Peaceful luxury spa relaxation lounge with linen daybed and ceramic tea set at Royal Park Spa in Deira Dubai',
  },
  {
    id: 'hammam-chamber',
    title: 'Marble Hammam Chamber',
    spaceLabel: 'Hammam & Bath',
    caption:
      'Honed cream marble, warm limestone arches, and antique brass basins crafted for authentic Moroccan and Turkish cleansing rituals.',
    image: '/images/treatment_hammam_ritual_1796106164135.jpg',
    alt: 'Traditional honed marble Moroccan and Turkish hammam chamber with brass basin and soft steam in Deira Dubai',
  },
  {
    id: 'couples-suite',
    title: 'Private Couples Suite',
    spaceLabel: 'Couples Sanctuary',
    caption:
      'Candlelit twin walnut treatment tables and a sculpted stone soaking tub reserved exclusively for shared relaxation.',
    image: '/images/treatment_couples_suite_1796106183914.jpg',
    alt: 'Private candlelit couples spa suite with dual walnut beds and freestanding stone soaking tub at Royal Park Spa',
  },
  {
    id: 'botanical-apothecary',
    title: 'Botanical Oils & Warm Stones',
    spaceLabel: 'Treatment Details',
    caption:
      'Curated botanical essential oil blends, smooth basalt stones, and freshly warmed organic cotton towels prepared for every session.',
    image: '/images/treatment_massage_oils_1796106162169.jpg',
    alt: 'Amber glass essential oils, dark smooth basalt stones, and rolled ivory linen towels on a travertine spa tray',
  },
  {
    id: 'facial-sanctuary',
    title: 'Facial & Skin Wellness Room',
    spaceLabel: 'Skincare Suite',
    caption:
      'Soft daylight, honed stone surfaces, and botanical skincare formulations selected for gentle, restorative facial care.',
    image: '/images/treatment_facial_botanical_1796106165362.jpg',
    alt: 'Minimalist luxury facial wellness room with travertine vanity, porcelain bowls, and botanical serums in Deira Dubai',
  },
];
