import type { Metadata } from 'next';
import { ServiceSection } from '@/components/ServiceSection';

export const metadata: Metadata = {
  title: 'Spa Services in Deira, Dubai',
  description:
    'Explore 19 spa treatments and Jacuzzi relaxation at Royal Park Spa in Port Saeed, Deira, Dubai.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return <ServiceSection />;
}
