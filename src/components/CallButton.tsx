'use client';

import { FaPhone } from 'react-icons/fa';
import { SITE_CONFIG } from '@/data/siteConfig';
import { useLanguage } from '@/i18n/LanguageProvider';

interface CallButtonProps {
  label?: string;
  variant?: 'outline' | 'subtle' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  ariaLabel?: string;
}

export function CallButton({
  label = 'Call Now',
  variant = 'outline',
  size = 'md',
  className = '',
  ariaLabel,
}: CallButtonProps) {
  const { t } = useLanguage();
  const variantClasses: Record<NonNullable<CallButtonProps['variant']>, string> = {
    outline:
      'bg-white text-[#211713] border border-[#211713]/20 hover:border-[#8E285D] hover:text-[#8E285D]',
    subtle:
      'bg-[#FAF7F2] text-[#211713] border border-[#211713]/15 hover:border-[#8E285D] hover:text-[#8E285D]',
    ghost:
      'bg-transparent text-[#211713] hover:text-[#8E285D] border border-transparent',
    dark:
      'bg-[#211713] text-[#FAF7F2] border border-[#211713] hover:bg-[#352620]',
  };

  const sizeClasses: Record<NonNullable<CallButtonProps['size']>, string> = {
    sm: 'px-3.5 py-2 text-xs min-h-[38px] gap-1.5',
    md: 'px-5 py-2.5 text-sm min-h-[44px] gap-2',
    lg: 'px-6 py-3.5 text-sm min-h-[48px] gap-2.5',
  };

  return (
    <a
      href={SITE_CONFIG.contact.phoneHref}
      aria-label={
        ariaLabel
          ? t(ariaLabel)
          : `${t(label)} ${t('at')} ${SITE_CONFIG.contact.phoneDisplay}`
      }
      className={`inline-flex items-center justify-center rounded-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      <FaPhone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{t(label)}</span>
    </a>
  );
}
