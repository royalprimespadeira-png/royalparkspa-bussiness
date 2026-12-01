import type { Metadata } from 'next';
import { About } from '@/components/About';

export const metadata: Metadata = {
  title: 'About Royal Park Spa',
  description:
    'Learn about Royal Park Spa at The Park Hotel in Port Saeed, Deira, Dubai.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return <About />;
}
