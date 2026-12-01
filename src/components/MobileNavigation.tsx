'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { NAV_ITEMS } from '@/data/siteConfig';
import { CallButton } from './CallButton';
import { WhatsAppButton } from './WhatsAppButton';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '@/i18n/LanguageProvider';

interface MobileNavigationProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
  onSelectSection: (sectionId: string) => void;
}

export function MobileNavigation({
  isOpen,
  activeSection,
  onClose,
  onSelectSection,
}: MobileNavigationProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-label={t('Mobile Navigation')}
      className="border-t border-[#211713]/10 bg-[#FAF7F2] px-5 pb-6 pt-4 shadow-lg lg:hidden"
    >
      <nav aria-label={t('Mobile Primary Navigation')} className="flex flex-col">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.sectionId;
          return (
            <Link
              key={item.sectionId}
              href={item.href}
              onClick={() => onSelectSection(item.sectionId)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[44px] items-center justify-between border-b border-[#211713]/8 py-2.5 text-base font-medium transition-colors ${
                isActive ? 'text-[#8E285D]' : 'text-[#211713]/85 hover:text-[#8E285D]'
              }`}
            >
              <span>{t(item.label)}</span>
              {isActive && (
                <span className="text-xs font-normal text-[#8E285D]">
                  {t('Current')}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <CallButton
          label={t('Call Now')}
          variant="outline"
          size="md"
          className="w-full"
        />
        <WhatsAppButton
          label={t('Book via WhatsApp')}
          variant="primary"
          size="md"
          className="w-full"
        />
      </div>
      <div className="mt-4">
        <LanguageToggle className="w-full" />
      </div>
    </div>
  );
}
