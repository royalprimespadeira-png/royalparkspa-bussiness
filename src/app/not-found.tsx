'use client';

import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useLanguage } from '@/i18n/LanguageProvider';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#FAF7F2] py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-5 text-center sm:px-8">
        <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
          {t('Page Not Found')}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#211713] sm:text-5xl">
          {t('We Could Not Find That Page')}
        </h1>
        <p className="mt-4 text-base leading-[1.7] text-[#211713]/72">
          {t(
            'The treatment or page you requested is unavailable. Return to Royal Park Spa to explore all 20 spa services in Deira, Dubai.'
          )}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#211713] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#382721] transition-colors"
          >
            <FaArrowLeft className="rtl-directional-icon h-4 w-4" aria-hidden="true" />
            <span>{t('Return Home')}</span>
          </Link>
          <WhatsAppButton
            label={t('Enquire on WhatsApp')}
            variant="primary"
            size="md"
          />
        </div>
      </div>
    </section>
  );
}
