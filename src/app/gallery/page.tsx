import type { Metadata } from 'next';
import { Gallery } from '@/components/Gallery';

export const metadata: Metadata = {
  title: 'Spa Gallery in Deira, Dubai',
  description:
    'View the spa spaces and wellness experiences at Royal Park Spa in Deira, Dubai.',
  alternates: {
    canonical: '/gallery',
  },
};

export default function GalleryPage() {
  return <Gallery />;
}
