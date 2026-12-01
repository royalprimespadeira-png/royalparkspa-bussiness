'use client';

import Link from 'next/link';
import {
  FaArrowLeft,
  FaCheck,
  FaChevronRight,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import type { SpaService } from '@/data/services';
import { localizeCategory, localizeService } from '@/data/localizedData';
import { SITE_CONFIG } from '@/data/siteConfig';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SpaImage } from './SpaImage';
import { WhatsAppButton } from './WhatsAppButton';
import { CallButton } from './CallButton';
import { ServiceCard } from './ServiceCard';

interface ServiceDetailContentProps {
  service: SpaService;
  relatedServices: SpaService[];
}

export function ServiceDetailContent({
  service,
  relatedServices,
}: ServiceDetailContentProps) {
  const { language, t } = useLanguage();
  const localizedService = localizeService(service, language);
  const whatsappMessage =
    language === 'ar'
      ? `مرحبًا، أود الاستفسار عن ${localizedService.name} في رويال بارك سبا بديرة ومعرفة مدة الجلسة والمواعيد المتاحة.`
      : `Hello, I would like to enquire about the ${localizedService.name} at Royal Park Spa in Deira, Dubai and check available session durations and timings.`;

  return (
    <div className="bg-[#FAF7F2]">
      <div className="border-b border-[#211713]/8 bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
          <nav
            aria-label={t('Breadcrumb')}
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#211713]/65"
          >
            <Link href="/" className="transition-colors hover:text-[#8E285D]">
              {t('Home')}
            </Link>
            <FaChevronRight className="rtl-directional-icon h-3.5 w-3.5 text-[#D5B38A]" aria-hidden="true" />
            <Link
              href="/services"
              className="transition-colors hover:text-[#8E285D]"
            >
              {t('Services')}
            </Link>
            <FaChevronRight className="rtl-directional-icon h-3.5 w-3.5 text-[#D5B38A]" aria-hidden="true" />
            <span aria-current="page" className="font-medium text-[#211713]">
              {localizedService.name}
            </span>
          </nav>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E285D] hover:text-[#731E4A]"
          >
            <FaArrowLeft className="rtl-directional-icon h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Back to all 20 services')}</span>
          </Link>
        </div>
      </div>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#211713]/10 bg-[#EFE9DF]">
                <SpaImage
                  src={localizedService.image}
                  alt={localizedService.imageAlt}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  fallbackTitle={localizedService.name}
                />
              </div>

              <div className="mt-6 rounded-sm border border-[#211713]/10 bg-white p-5">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8E285D]"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-[#211713]/75">
                    <p className="font-medium text-[#211713]">
                      {t('Available at Royal Park Spa')}
                    </p>
                    <p className="mt-1">{t(SITE_CONFIG.address.full)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#211713]/65">
                <span className="font-medium text-[#8E285D]">
                  {localizeCategory(service.category, language)}
                </span>
                <span aria-hidden="true" className="text-[#D5B38A]">
                  ·
                </span>
                <span>
                  {localizedService.duration ??
                    t('Session duration confirmed on enquiry')}
                </span>
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2.25rem,3.6vw,3.4rem)] font-medium leading-[1.1] text-[#211713]">
                {localizedService.name}
              </h1>

              <p className="mt-5 text-lg leading-[1.65] text-[#211713]/85">
                {localizedService.shortDescription}
              </p>

              <p className="mt-3 text-base leading-[1.75] text-[#211713]/78">
                {localizedService.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5 border-y border-[#211713]/10 py-6">
                <WhatsAppButton
                  message={whatsappMessage}
                  label={t('Book via WhatsApp')}
                  variant="primary"
                  size="lg"
                />
                <CallButton
                  label={t('Call Now')}
                  variant="outline"
                  size="lg"
                  className="tabular-nums"
                />
              </div>

              <div className="mt-8">
                <h2 className="font-serif text-2xl font-medium text-[#211713]">
                  {t('What to Expect')}
                </h2>
                <ul className="mt-4 space-y-3">
                  {localizedService.whatToExpect.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-[1.65] text-[#211713]/75"
                    >
                      <FaCheck
                        className="mt-1 h-4 w-4 shrink-0 text-[#8E285D]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-sm border border-[#211713]/10 bg-white p-5">
                <h2 className="font-serif text-xl font-medium text-[#211713]">
                  {t('Before Your Session')}
                </h2>
                <p className="mt-2 text-sm leading-[1.7] text-[#211713]/72">
                  {localizedService.preparationNote}
                </p>
              </div>

              <div className="mt-8">
                <h2 className="font-serif text-2xl font-medium text-[#211713]">
                  {t('Treatment Questions')}
                </h2>
                <div className="mt-4 divide-y divide-[#211713]/10 border-y border-[#211713]/10">
                  {localizedService.faqs.map((faq) => (
                    <div key={faq.question} className="py-4">
                      <h3 className="font-serif text-lg font-medium text-[#211713]">
                        {faq.question}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.7] text-[#211713]/72">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#211713]/8 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
                {t('Continue Exploring')}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#211713]">
                {t('Related Spa Treatments')}
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-[#8E285D] underline decoration-[#D5B38A] underline-offset-4 hover:text-[#731E4A]"
            >
              {t('View all 20 services')}
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((related) => (
              <ServiceCard key={related.id} service={related} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
