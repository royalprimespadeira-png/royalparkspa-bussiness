 'use client';

import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { SITE_CONFIG } from '@/data/siteConfig';
import { SpaImage } from './SpaImage';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '@/i18n/LanguageProvider';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative bg-[#FAF7F2] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pe-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
              {t('Port Saeed, Deira · Dubai')}
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.08] tracking-tight text-[#211713]">
              {t('Welcome to Your Sanctuary in Deira')}
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.7] text-[#211713]/75 sm:text-[17px]">
              {t(
                'Discover a peaceful wellness experience in Deira, Dubai, with relaxing spa treatments in a welcoming and comfortable environment. Nestled inside The Park Hotel in Port Saeed, Royal Park Spa offers serene private suites, 19 spa treatments, and Jacuzzi relaxation.'
              )}
            </p>

            <div className="mt-9 flex flex-nowrap items-center gap-2 sm:gap-3.5">
              <Link
                href="/services"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-sm bg-[#211713] px-3 py-3 text-xs font-medium whitespace-nowrap text-[#FAF7F2] transition-colors duration-200 hover:bg-[#382721] sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span className="sm:hidden">{t('Services')}</span>
                <span className="hidden sm:inline">{t('Explore Services')}</span>
                <FaArrowRight className="rtl-directional-icon h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <WhatsAppButton
                label={t('WhatsApp')}
                variant="primary"
                size="md"
                className="px-3 text-xs sm:px-5 sm:text-sm"
                ariaLabel={t('Book an appointment via WhatsApp')}
              />
            </div>

            <div className="mt-10 border-t border-[#211713]/10 pt-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#211713]/65">
                <span>{t('The Park Hotel, Port Saeed, Deira')}</span>
                <span aria-hidden="true" className="text-[#D5B38A]">
                  ·
                </span>
                <span>{t('19 Spa Treatments & Jacuzzi')}</span>
                <span aria-hidden="true" className="text-[#D5B38A]">
                  ·
                </span>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  dir="ltr"
                  className="font-medium text-[#211713] hover:text-[#8E285D] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Sanctuary Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#211713]/10 bg-[#EFE9DF] shadow-[0_18px_50px_-24px_rgba(33,23,19,0.22)] lg:h-full lg:min-h-[480px] lg:aspect-auto">
              <SpaImage
                src={SITE_CONFIG.heroImage}
                alt={t(
                  'Female spa therapist in a warm, softly lit treatment room at Royal Park Spa in Deira, Dubai'
                )}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                fallbackTitle={t('Royal Park Spa Sanctuary')}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
