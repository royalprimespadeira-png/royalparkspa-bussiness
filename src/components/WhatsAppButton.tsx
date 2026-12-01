'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '@/data/siteConfig';
import { useLanguage } from '@/i18n/LanguageProvider';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'subtle' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  ariaLabel?: string;
}

export function WhatsAppButton({
  message,
  label = 'Book via WhatsApp',
  variant = 'primary',
  size = 'md',
  className = '',
  ariaLabel,
}: WhatsAppButtonProps) {
  const { language, t } = useLanguage();
  const localizedMessage =
    message ??
    (language === 'ar'
      ? 'مرحبًا، أود الاستفسار عن خدمات السبا والمواعيد المتاحة.'
      : undefined);
  const href = buildWhatsAppUrl(localizedMessage);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    primary:
      'bg-[#8E285D] text-white hover:bg-[#731E4A] border border-[#8E285D] shadow-xs',
    outline:
      'bg-transparent text-[#8E285D] border border-[#8E285D]/40 hover:bg-[#8E285D] hover:text-white',
    subtle:
      'bg-[#FAF7F2] text-[#211713] border border-[#211713]/15 hover:border-[#8E285D] hover:text-[#8E285D]',
    dark:
      'bg-[#211713] text-[#FAF7F2] border border-[#211713] hover:bg-[#8E285D] hover:border-[#8E285D]',
  };

  const sizeClasses: Record<NonNullable<WhatsAppButtonProps['size']>, string> = {
    sm: 'px-3.5 py-2 text-xs min-h-[38px] gap-1.5',
    md: 'px-5 py-2.5 text-sm min-h-[44px] gap-2',
    lg: 'px-6 py-3.5 text-sm min-h-[48px] gap-2.5',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ? t(ariaLabel) : t(label)}
      className={`inline-flex items-center justify-center rounded-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{t(label)}</span>
    </a>
  );
}
