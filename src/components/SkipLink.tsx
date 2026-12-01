'use client';

import { useLanguage } from '@/i18n/LanguageProvider';

export function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#211713] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
    >
      {t('Skip to main content')}
    </a>
  );
}
