import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailContent } from '@/components/ServiceDetailContent';
import {
  getRelatedServices,
  getServiceBySlug,
  SPA_SERVICES,
} from '@/data/services';
import { SITE_CONFIG } from '@/data/siteConfig';

const BASE_URL = process.env.APP_URL || 'https://royalparkspa.example.com';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SPA_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Treatment Not Found',
    };
  }

  return {
    title: `${service.name} in Deira, Dubai`,
    description: `${service.shortDescription} Book ${service.name} at Royal Park Spa in Port Saeed, Deira, Dubai via WhatsApp or phone.`,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `/services/${service.slug}`,
      title: `${service.name} | Royal Park Spa Deira, Dubai`,
      description: service.shortDescription,
      images: [
        {
          url: service.image,
          width: 1200,
          height: 900,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.name} | Royal Park Spa Deira, Dubai`,
      description: service.shortDescription,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.slug, 4);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.name,
        serviceType: service.category,
        description: service.overview,
        image: `${BASE_URL}${service.image}`,
        provider: {
          '@type': 'DaySpa',
          name: SITE_CONFIG.brandName,
          telephone: SITE_CONFIG.contact.phoneRaw,
          address: {
            '@type': 'PostalAddress',
            streetAddress: SITE_CONFIG.address.street,
            addressLocality: 'Port Saeed, Deira, Dubai',
            addressCountry: 'AE',
          },
        },
        areaServed: {
          '@type': 'Place',
          name: 'Deira, Dubai, United Arab Emirates',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: BASE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${BASE_URL}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.name,
            item: `${BASE_URL}/services/${service.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ServiceDetailContent service={service} relatedServices={relatedServices} />
    </>
  );
}
