import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE_CONFIG } from '@/data/siteConfig';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingContactButtons } from '@/components/FloatingContactButtons';
import { MassageOfferPopup } from '@/components/MassageOfferPopup';
import { SkipLink } from '@/components/SkipLink';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const BASE_URL = process.env.APP_URL || 'https://royalparkspa.example.com';

export const viewport: Viewport = {
  themeColor: '#FAF7F2',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  icons: {
    icon: '/images/logo/icon.png',
    apple: '/images/logo/icon.png',
  },
  title: {
    default: 'Royal Park Spa | Luxury Wellness Spa in Deira, Dubai',
    template: '%s | Royal Park Spa Deira, Dubai',
  },
  description:
    'Discover 19 professional spa treatments and Jacuzzi relaxation at The Park Hotel in Port Saeed, Deira, Dubai. Enquire directly via WhatsApp or phone.',
  keywords: [
    'Spa in Deira Dubai',
    'Wellness spa in Deira',
    'Spa near Port Saeed',
    'Spa services in Deira Dubai',
    'Relaxation spa in Deira',
    'Royal Park Spa Deira',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: '/',
    siteName: SITE_CONFIG.brandName,
    title: 'Royal Park Spa | Luxury Wellness Spa in Deira, Dubai',
    description:
      'Experience professional spa treatments and Jacuzzi relaxation in Port Saeed, Deira, Dubai at The Park Hotel. View all 20 services and enquire directly via WhatsApp.',
    images: [
      {
        url: SITE_CONFIG.heroImage,
        width: 1200,
        height: 900,
        alt: 'Female spa therapist in a warm treatment room at Royal Park Spa in Port Saeed, Deira, Dubai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Royal Park Spa | Luxury Wellness Spa in Deira, Dubai',
    description:
      'Discover 19 professional spa treatments and Jacuzzi relaxation at Royal Park Spa in Port Saeed, Deira, Dubai.',
    images: [SITE_CONFIG.heroImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DaySpa',
        '@id': `${BASE_URL}/#dayspa`,
        name: SITE_CONFIG.brandName,
        url: BASE_URL,
        image: `${BASE_URL}${SITE_CONFIG.heroImage}`,
        description: SITE_CONFIG.description,
        telephone: SITE_CONFIG.contact.phoneRaw,
        email: SITE_CONFIG.contact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.address.street,
          addressLocality: 'Port Saeed, Deira, Dubai',
          addressCountry: 'AE',
        },
        areaServed: {
          '@type': 'Place',
          name: 'Deira, Dubai, United Arab Emirates',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: BASE_URL,
        name: SITE_CONFIG.brandName,
        inLanguage: 'en',
      },
    ],
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-[#FAF7F2] text-[#211713] antialiased selection:bg-[#8E285D]/15 selection:text-[#211713]">
        <LanguageProvider>
          <SkipLink />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />

          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingContactButtons />
          <MassageOfferPopup />
        </LanguageProvider>
      </body>
    </html>
  );
}
