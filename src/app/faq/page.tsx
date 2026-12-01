import type { Metadata } from 'next';
import { FAQ } from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Spa FAQs',
  description:
    'Find answers to common questions about treatments and visiting Royal Park Spa in Deira, Dubai.',
  alternates: {
    canonical: '/faq',
  },
};

export default function FAQPage() {
  return <FAQ />;
}
