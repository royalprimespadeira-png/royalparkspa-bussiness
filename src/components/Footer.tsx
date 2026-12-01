'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaTimes,
  FaWhatsapp,
} from 'react-icons/fa';
import { buildWhatsAppUrl, NAV_ITEMS, SITE_CONFIG } from '@/data/siteConfig';
import { SPA_SERVICES } from '@/data/services';
import { localizeService } from '@/data/localizedData';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '@/i18n/LanguageProvider';
import { formatCopy } from '@/i18n/copy';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const { language, t } = useLanguage();
  const [openLegal, setOpenLegal] = useState<LegalDoc>(null);
  const featuredServices = SPA_SERVICES.slice(0, 8);
  const moreServices = SPA_SERVICES.slice(8);

  return (
    <footer className="border-t border-[#FAF7F2]/10 bg-[#211713] text-[#FAF7F2]">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-serif text-3xl font-medium tracking-tight text-[#FAF7F2]"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-[1.75] text-[#FAF7F2]/75">
              {t(
                'A tranquil luxury wellness sanctuary at The Park Hotel in Port Saeed, Deira, Dubai—offering 19 spa treatments and Jacuzzi relaxation in a calm, comfortable setting.'
              )}
            </p>

            <div className="mt-6 space-y-3 text-sm text-[#FAF7F2]/80">
              <div className="flex items-start gap-2.5">
                <FaMapMarkerAlt
                  className="mt-1 h-4 w-4 shrink-0 text-[#D5B38A]"
                  aria-hidden="true"
                />
                <span>{t(SITE_CONFIG.address.full)}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FaPhone className="h-4 w-4 shrink-0 text-[#D5B38A]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  dir="ltr"
                  className="hover:text-[#D5B38A] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FaWhatsapp
                  className="h-4 w-4 shrink-0 text-[#D5B38A]"
                  aria-hidden="true"
                />
                <a
                  href={buildWhatsAppUrl()}
                  dir="ltr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D5B38A] transition-colors"
                >
                  {formatCopy(language, 'WhatsApp Reception ({phone})', {
                    phone: SITE_CONFIG.contact.phoneDisplay,
                  })}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FaEnvelope className="h-4 w-4 shrink-0 text-[#D5B38A]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  dir="ltr"
                  className="break-all hover:text-[#D5B38A] transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-medium text-[#D5B38A]">
              {t('Navigation')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/75">
              {NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  {t('FAQs')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments Column 1 */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-medium text-[#D5B38A]">
              {t('Massage & Holistic')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/75">
              {featuredServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {localizeService(service, language).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments Column 2 */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-medium text-[#D5B38A]">
              {t('Hammam, Body & Suites')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/75">
              {moreServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {localizeService(service, language).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF7F2]/12 pt-6 text-xs text-[#FAF7F2]/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {t('Port Saeed, Deira, Dubai, UAE.')}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              {t('Privacy Policy')}
            </button>
            <button
              type="button"
              onClick={() => setOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              {t('Terms of Use')}
            </button>
          </div>
        </div>
      </div>

      {/* Legal Notice Modal (ensures zero dead placeholder links) */}
      {openLegal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(openLegal === 'privacy' ? 'Privacy Policy' : 'Terms of Use')}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211713]/80 p-4 backdrop-blur-xs"
          onClick={() => setOpenLegal(null)}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#211713]/15 bg-[#FAF7F2] p-6 text-[#211713] shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#211713]/10 pb-4">
              <h3 className="font-serif text-2xl font-medium">
                {t(openLegal === 'privacy' ? 'Privacy Policy' : 'Terms of Use')}
              </h3>
              <button
                type="button"
                onClick={() => setOpenLegal(null)}
                aria-label="Close legal notice"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#211713]/70 hover:bg-[#211713]/8 hover:text-[#211713]"
              >
                <FaTimes className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-[1.7] text-[#211713]/75">
              {openLegal === 'privacy' ? (
                <>
                  <p>
                    {t(
                      'This website operates as a frontend informational guide for Royal Park Spa at The Park Hotel, Port Saeed, Deira, United Arab Emirates.'
                    )}
                  </p>
                  <p>
                    {t(
                      'Details typed into the WhatsApp enquiry form stay solely in your browser to prepare a WhatsApp link and are never stored on a website database. For privacy questions, email'
                    )}{' '}
                    <a
                      href={SITE_CONFIG.contact.emailHref}
                      className="font-medium text-[#8E285D] underline"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    {t(
                      'All spa treatments presented by Royal Park Spa are professional, non-medical relaxation and wellness services offered at our Port Saeed, Deira location.'
                    )}
                  </p>
                  <p>
                    {t(
                      'Treatment availability, session durations, and appointment timings are confirmed directly by our reception desk via phone or WhatsApp at'
                    )}{' '}
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="font-medium text-[#8E285D] underline tabular-nums"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                    .
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
