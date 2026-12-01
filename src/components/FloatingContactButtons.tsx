'use client';

import { CallButton } from './CallButton';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '@/i18n/LanguageProvider';

export function FloatingContactButtons() {
  const { t, language } = useLanguage();

  return (
    <div className="floating-contact-buttons fixed right-3 bottom-3 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-5">
      <CallButton
        label={t('Call')}
        variant="dark"
        size="md"
        className="rounded-full shadow-lg"
        ariaLabel={t('Call Royal Park Spa')}
      />
      <WhatsAppButton
        label={t('WhatsApp')}
        size="md"
        className="rounded-full shadow-lg"
        ariaLabel={
          language === 'ar'
            ? 'تواصلوا مع رويال بارك سبا عبر واتساب'
            : 'Chat with Royal Park Spa on WhatsApp'
        }
      />
    </div>
  );
}
