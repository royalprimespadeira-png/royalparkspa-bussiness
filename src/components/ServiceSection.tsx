'use client';

import { useState } from 'react';
import {
  SERVICE_CATEGORIES,
  SPA_SERVICES,
  type ServiceCategory,
} from '@/data/services';
import { localizeCategory } from '@/data/localizedData';
import { ServiceCard } from './ServiceCard';
import { useLanguage } from '@/i18n/LanguageProvider';

export function ServiceSection() {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<
    'All Services' | ServiceCategory
  >('All Services');

  const visibleServices =
    selectedCategory === 'All Services'
      ? SPA_SERVICES
      : SPA_SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <section
      id="services"
      className="border-t border-[#211713]/8 bg-[#FAF7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
              {t('Wellness Menu · 20 Spa Services')}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] text-[#211713]">
              {t('Explore Our Spa Services')}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#211713]/72">
              {t(
                'Discover relaxing wellness experiences designed to create a peaceful and comfortable spa experience in Deira, Dubai. Select a service to read its details or message us directly to confirm availability.'
              )}
            </p>
          </div>

          <p className="text-xs text-[#211713]/60 tabular-nums lg:text-right">
            {t('Showing {visible} of {total} services')
              .replace('{visible}', String(visibleServices.length))
              .replace('{total}', String(SPA_SERVICES.length))}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label={t('Filter spa services by category')}
          className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#211713]/10 pb-4"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#211713] text-[#FAF7F2]'
                    : 'bg-white text-[#211713]/75 border border-[#211713]/12 hover:border-[#8E285D] hover:text-[#8E285D]'
                }`}
              >
                {category === 'All Services'
                  ? `${t('All Services')} (${SPA_SERVICES.length})`
                  : localizeCategory(category, language)}
              </button>
            );
          })}
        </div>

        {/* Responsive service grid: 4 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
