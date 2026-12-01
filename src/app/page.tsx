import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { ServiceSection } from '@/components/ServiceSection';
import { TherapistSection } from '@/components/TherapistSection';
import { Gallery } from '@/components/Gallery';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { SPA_FAQS } from '@/data/faqs';

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SPA_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <About />
      <ServiceSection />
      <TherapistSection />
      <Gallery />
      <FAQ />
      <Contact />
    </>
  );
}
