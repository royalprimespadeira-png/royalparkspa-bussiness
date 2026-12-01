'use client';

import { useLanguage } from '@/i18n/LanguageProvider';

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { language, setLanguage, t } = useLanguage();
  const nextLanguage = language === 'en' ? 'ar' : 'en';

  return (
    <button
      type="button"
      lang={nextLanguage}
      dir={nextLanguage === 'ar' ? 'rtl' : 'ltr'}
      aria-label={t(
        language === 'en'
          ? 'Switch website language to Arabic'
          : 'Switch website language to English'
      )}
      onClick={() => setLanguage(nextLanguage)}
      className={`inline-flex min-h-[40px] items-center justify-center rounded-sm border border-[#211713]/15 px-3 text-xs font-medium text-[#211713] transition-colors hover:border-[#8E285D] hover:text-[#8E285D] ${className}`}
    >
      {nextLanguage === 'ar' ? 'العربية' : 'English'}
    </button>
  );
}
