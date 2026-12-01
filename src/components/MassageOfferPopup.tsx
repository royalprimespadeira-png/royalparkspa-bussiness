'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FaTimes } from 'react-icons/fa';
import { CallButton } from './CallButton';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '@/i18n/LanguageProvider';

const OFFER_MESSAGE =
  'Hello, I saw your massage offer from AED 99. Please share eligible treatments and available appointment times.';

export function MassageOfferPopup() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsOpen(true);
    }, 10000);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="massage-offer-title"
      aria-describedby="massage-offer-description"
      onCancel={(event) => {
        event.preventDefault();
        setIsOpen(false);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
      className="fixed m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-sm border-0 bg-[#FAF7F2] p-0 text-[#211713] shadow-2xl backdrop:bg-[#211713]/65"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2">
        <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[390px]">
          <Image
            src="/images/services/5.webp"
            alt={t('Portrait of a woman illustrating the massage offer')}
            fill
            sizes="(max-width: 640px) 100vw, 360px"
            className="object-cover object-top"
          />
        </div>

        <div className="relative flex flex-col justify-center p-5 sm:p-8 lg:p-10">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close massage offer"
            className="offer-close-button absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#211713]/15 bg-white text-[#211713] transition-colors hover:border-[#8E285D] hover:text-[#8E285D]"
          >
            <FaTimes className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
            {t('SPECIAL SPA OFFER')}
          </p>
          <h2
            id="massage-offer-title"
            className="mt-3 max-w-[14ch] font-serif text-3xl font-medium leading-tight sm:text-4xl"
          >
            {t('Relax with a Massage')}
          </h2>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="font-serif text-4xl font-medium text-[#8E285D]">
              AED 99
            </span>
            <span className="text-sm text-[#211713]/65">{t('starting price')}</span>
          </p>
          <p
            id="massage-offer-description"
            className="mt-3 text-sm leading-6 text-[#211713]/72"
          >
            {t(
              'Selected massage offers from AED 99. Contact our team to confirm eligible treatments, availability, and booking details.'
            )}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2">
            <WhatsAppButton
              label={t('WhatsApp')}
              message={
                language === 'ar'
                  ? 'مرحبًا، اطلعت على عرض التدليك ابتداءً من 99 درهمًا. يرجى إخباري بالعلاجات المشمولة والمواعيد المتاحة.'
                  : OFFER_MESSAGE
              }
              size="md"
              className="w-full"
            />
            <CallButton label={t('Call Now')} size="md" className="w-full" />
          </div>
        </div>
      </div>
    </dialog>
  );
}
