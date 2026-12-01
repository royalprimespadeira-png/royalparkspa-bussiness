'use client';

import { FaCouch, FaHandshake, FaSpa, FaUserCheck } from 'react-icons/fa';
import { SITE_CONFIG } from '@/data/siteConfig';
import { SpaImage } from './SpaImage';
import { useLanguage } from '@/i18n/LanguageProvider';

const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Comfortable Spa Environment',
    description:
      'Clean, thoughtfully arranged private treatment rooms and quiet lounge spaces designed for complete ease from the moment you arrive.',
    Icon: FaCouch,
  },
  {
    number: '02',
    title: 'Professional Therapists',
    description:
      'Attentive wellness specialists who listen closely to your comfort preferences and maintain respectful, unhurried care throughout every session.',
    Icon: FaUserCheck,
  },
  {
    number: '03',
    title: 'Relaxing Atmosphere',
    description:
      'Soft warm lighting, gentle botanical aromas, and acoustic calm offer a peaceful pause from the lively rhythm of Deira, Dubai.',
    Icon: FaSpa,
  },
  {
    number: '04',
    title: 'Personalized Experience',
    description:
      'Every treatment—from pressure level and warm oils to targeted focus areas—is adapted thoughtfully to suit your visit.',
    Icon: FaHandshake,
  },
] as const;

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="border-t border-[#211713]/8 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Top Two-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#211713]/10 bg-[#FAF7F2] lg:h-full lg:min-h-[400px] lg:aspect-auto">
              <SpaImage
                src={SITE_CONFIG.aboutImage}
                alt={t(
                  'Female spa therapist standing in a warmly lit treatment room at Royal Park Spa in Deira, Dubai'
                )}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                fallbackTitle={t('Royal Park Spa Lounge')}
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
              {t('About Royal Park Spa')}
            </p>

            <h2 className="mt-3 font-serif text-[clamp(2rem,3.2vw,3rem)] font-medium leading-[1.14] text-[#211713]">
              {t('Experience Relaxation and Wellness in Deira')}
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-[#211713]/75">
              <p>
                {t(
                  'Set within The Park Hotel on 27 Street in Port Saeed, Royal Park Spa welcomes Deira residents, professionals, and Dubai travelers seeking a calm, restorative sanctuary away from the pace of the city.'
                )}
              </p>
              <p>
                {t(
                  'Whether you visit for a classic Swedish or Aromatherapy massage, focused Deep Tissue bodywork, a traditional Moroccan or Turkish hammam ritual, or a soothing botanical facial, each visit is paced around quiet comfort, cleanliness, and genuine hospitality.'
                )}
              </p>
              <p>
                {t(
                  'Our wellness menu features 19 spa treatments plus Jacuzzi relaxation, so you can choose the experience that suits you—confirmed through direct WhatsApp or telephone enquiry with our reception team.'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 4 Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {ABOUT_PILLARS.map(({ number, title, description, Icon }) => (
            <div
              key={title}
              className="flex flex-col justify-between rounded-sm border border-[#211713]/10 bg-[#FAF7F2] p-6 transition-colors duration-200 hover:border-[#D5B38A]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg font-medium text-[#8E285D] tabular-nums">
                    {number}
                  </span>
                  <Icon
                    className="h-5 w-5 text-[#211713]/65"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium leading-snug text-[#211713]">
                  {t(title)}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#211713]/72">
                  {t(description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
