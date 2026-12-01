import type { Metadata } from 'next';
import { TherapistSection } from '@/components/TherapistSection';

export const metadata: Metadata = {
  title: 'Spa Therapists in Deira, Dubai',
  description:
    'Meet the wellness therapists at Royal Park Spa in Port Saeed, Deira, Dubai.',
  alternates: {
    canonical: '/therapists',
  },
};

export default function TherapistsPage() {
  return <TherapistSection />;
}
