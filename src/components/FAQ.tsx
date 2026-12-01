'use client';

import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { SPA_FAQS } from '@/data/faqs';
import { localizeFAQ } from '@/data/localizedData';
import { useLanguage } from '@/i18n/LanguageProvider';

export function FAQ() {
  const { language, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(SPA_FAQS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="border-t border-[#211713]/8 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
              {t('Guest Information')}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.2vw,3rem)] font-medium leading-[1.12] text-[#211713]">
              {t('Frequently Asked Questions')}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#211713]/72">
              {t(
                'Helpful details about visiting Royal Park Spa at The Park Hotel in Port Saeed, Deira. For current session availability or personal requests, our reception is happy to assist directly.'
              )}
            </p>
          </div>

          {/* Right Accessible Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#211713]/10 border-y border-[#211713]/10">
              {SPA_FAQS.map((faqItem) => {
                const item = localizeFAQ(faqItem, language);
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex w-full min-h-[56px] items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#8E285D]"
                      >
                        <span className="font-serif text-xl font-medium leading-snug text-[#211713] sm:text-[22px]">
                          {item.question}
                        </span>
                        <FaChevronDown
                          className={`h-5 w-5 shrink-0 text-[#8E285D] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-6 pr-8"
                    >
                      <p className="text-[15px] leading-[1.75] text-[#211713]/75">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
