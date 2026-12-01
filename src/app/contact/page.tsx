import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';

export const metadata: Metadata = {
  title: 'Contact Royal Park Spa',
  description:
    'Contact Royal Park Spa at The Park Hotel in Port Saeed, Deira, Dubai to enquire about treatments and appointments.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return <Contact />;
}
