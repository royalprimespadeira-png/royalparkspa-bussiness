export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const SITE_CONFIG = {
  brandName: 'Royal Park Spa',
  shortTagline: 'Luxury Wellness Sanctuary in Deira, Dubai',
  description:
    'Discover 19 professional spa treatments and Jacuzzi relaxation at Royal Park Spa in Port Saeed, Deira, Dubai.',
  address: {
    full: 'The Park Hotel, 27 Street, Road, Port Saeed, Deira, United Arab Emirates',
    street: 'The Park Hotel, 27 Street, Road',
    district: 'Port Saeed, Deira',
    city: 'Dubai',
    country: 'United Arab Emirates',
  },
  contact: {
    phoneRaw: '+971581013435',
    phoneDisplay: '+971 58 101 3435',
    phoneHref: 'tel:+971581013435',
    whatsappNumber: '971581013435',
    email: 'info.royalparkspa@gmail.com',
    emailHref: 'mailto:info.royalparkspa@gmail.com',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Park+Hotel+27+Street+Port+Saeed+Deira+Dubai+United+Arab+Emirates',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=The+Park+Hotel+27+Street+Port+Saeed+Deira+Dubai+United+Arab+Emirates',
  },
  defaultWhatsAppMessage:
    'Hello, I would like to enquire about your spa services and appointment availability.',
  heroImage: '/images/other/hero.png',
  aboutImage: '/images/other/about.png',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', sectionId: 'home' },
  { label: 'About', href: '/about', sectionId: 'about' },
  { label: 'Services', href: '/services', sectionId: 'services' },
  { label: 'Therapists', href: '/therapists', sectionId: 'therapists' },
  { label: 'Gallery', href: '/gallery', sectionId: 'gallery' },
  { label: 'Contact', href: '/contact', sectionId: 'contact' },
];

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || SITE_CONFIG.defaultWhatsAppMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}
