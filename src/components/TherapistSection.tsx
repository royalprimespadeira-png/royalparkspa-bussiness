'use client';

import { THERAPISTS } from '@/data/therapists';
import { localizeTherapist } from '@/data/localizedData';
import { TherapistCard } from './TherapistCard';
import { useLanguage } from '@/i18n/LanguageProvider';

export function TherapistSection() {
  const { language, t } = useLanguage();

  return (
    <section
      id="therapists"
      className="border-t border-[#211713]/8 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
            {t('Wellness Specialists')}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] text-[#211713]">
            {t('Meet Our Professional Therapists')}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#211713]/72">
            {t(
              'Meet our dedicated wellness professionals committed to creating a relaxing, comfortable, and welcoming experience. Share any treatment or specialist preference when booking so our Deira reception can prepare your session thoughtfully.'
            )}
          </p>
        </div>

        {/* 4 columns desktop, 2 columns tablet, 1 column mobile */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {THERAPISTS.map((therapist, idx) => (
            <TherapistCard
              key={therapist.id}
              therapist={localizeTherapist(therapist, language)}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
