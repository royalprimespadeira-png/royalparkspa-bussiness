'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaBars, FaPhone, FaTimes } from 'react-icons/fa';
import { NAV_ITEMS, SITE_CONFIG } from '@/data/siteConfig';
import { WhatsAppButton } from './WhatsAppButton';
import { MobileNavigation } from './MobileNavigation';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '@/i18n/LanguageProvider';

export function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') {
      const activeItem = NAV_ITEMS.find(
        (item) =>
          item.href !== '/' &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`))
      );
      setActiveSection(activeItem?.sectionId ?? '');
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#211713]/10'
          : 'bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-[#211713]/8'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand Logo */}
        <Link
          href="/"
          aria-label={t('Royal Park Spa home')}
          className="shrink-0 transition-opacity duration-150 hover:opacity-80"
        >
          <Image
            src="/images/logo/logo-rose.png"
            alt={SITE_CONFIG.brandName}
            width={282}
            height={84}
            priority
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label={t('Primary Navigation')}
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                onClick={() => setActiveSection(item.sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#8E285D]'
                    : 'text-[#211713]/75 hover:text-[#211713]'
                }`}
              >
                {t(item.label)}
                <span
                  aria-hidden="true"
                  className={`nav-active-underline absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#8E285D] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Direct Contact Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <LanguageToggle />

          <a
            href={SITE_CONFIG.contact.phoneHref}
            aria-label={t('Call Royal Park Spa at +971 58 101 3435')}
            className="hidden xl:inline-flex items-center gap-1.5 text-sm font-medium text-[#211713]/80 hover:text-[#8E285D] whitespace-nowrap shrink-0 transition-colors duration-150 tabular-nums"
          >
            <FaPhone className="h-3.5 w-3.5 text-[#8E285D]" aria-hidden="true" />
            <span>{t('Call Now')}</span>
          </a>

          <WhatsAppButton
            label="WhatsApp"
            size="sm"
            variant="primary"
            className="hidden sm:inline-flex"
            ariaLabel={t('Book an appointment via WhatsApp')}
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={t(
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            )}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#211713]/15 text-[#211713] hover:border-[#8E285D] hover:text-[#8E285D] transition-colors lg:hidden"
          >
            {mobileOpen ? (
              <FaTimes className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FaBars className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        activeSection={activeSection}
        onClose={() => setMobileOpen(false)}
        onSelectSection={(id) => {
          setActiveSection(id);
          setMobileOpen(false);
        }}
      />
    </header>
  );
}
