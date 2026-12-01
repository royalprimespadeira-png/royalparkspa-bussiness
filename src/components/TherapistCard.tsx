import type { TherapistProfile } from '@/data/therapists';
import { FaSpa } from 'react-icons/fa';
import { SpaImage } from './SpaImage';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '@/i18n/LanguageProvider';
import { formatCopy } from '@/i18n/copy';

interface TherapistCardProps {
  therapist: TherapistProfile;
  index: number;
}

export function TherapistCard({ therapist, index }: TherapistCardProps) {
  const { language, t } = useLanguage();
  const displayName = therapist.name || therapist.professionalTitle;
  const whatsappMessage =
    language === 'ar'
      ? `مرحبًا، أود الاستفسار عن حجز جلسة مع ${therapist.whatsappInquiryLabel} في رويال بارك سبا بديرة.`
      : `Hello, I would like to enquire about booking a session with your ${therapist.whatsappInquiryLabel} at Royal Park Spa in Deira.`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-[#211713]/10 bg-[#FAF7F2] transition-colors duration-200 hover:border-[#D5B38A]">
      {/* Portrait Area: Renders real image when configured, or clean architectural monogram frame without inventing a face */}
      <div className="relative aspect-square w-full overflow-hidden border-b border-[#211713]/8 bg-gradient-to-br from-[#F4EEE5] via-[#FAF7F2] to-[#ECE2D5]">
        {therapist.image ? (
          <SpaImage
            src={therapist.image}
            alt={
              therapist.imageAlt ||
              (language === 'ar'
                ? `${displayName} في رويال بارك سبا بديرة`
                : `${displayName} at Royal Park Spa Deira`)
            }
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top"
            fallbackTitle={displayName}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <FaSpa className="h-11 w-11 text-[#8E285D]/65" aria-hidden="true" />
            <span className="mt-3 font-serif text-sm tracking-wide text-[#211713]/60 tabular-nums">
              {formatCopy(language, 'Specialist Team {number}', {
                number: `0${index + 1}`,
              })}
            </span>
          </div>
        )}
      </div>

      {/* Profile Content */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-[#8E285D]">
          {therapist.specialtyFocus}
        </p>

        <h3 className="mt-2 font-serif text-[22px] font-medium leading-[1.2] text-[#211713]">
          {displayName}
        </h3>

        {therapist.name && (
          <p className="mt-1 text-xs text-[#211713]/65">
            {therapist.professionalTitle}
          </p>
        )}

        <p className="mt-3 flex-1 text-sm leading-[1.65] text-[#211713]/72">
          {therapist.shortDescription}
        </p>

        {/* Optional Verified Metadata Rows (rendered cleanly only when provided) */}
        <dl className="mt-4 space-y-1.5 border-t border-[#211713]/8 pt-3.5 text-xs text-[#211713]/65">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-[#211713]/50">{t('Experience')}</dt>
            <dd className="text-right font-medium text-[#211713]/80">
              {therapist.experience || t('Confirmed on enquiry')}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-[#211713]/50">{t('Languages')}</dt>
            <dd className="text-right font-medium text-[#211713]/80">
              {therapist.languages?.length
                ? therapist.languages.join(', ')
                : t('Confirmed on enquiry')}
            </dd>
          </div>
          {therapist.qualifications && therapist.qualifications.length > 0 && (
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[#211713]/50">{t('Qualifications')}</dt>
              <dd className="text-right font-medium text-[#211713]/80">
                {therapist.qualifications.join(', ')}
              </dd>
            </div>
          )}
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-[#211713]/50">{t('Availability')}</dt>
            <dd className="text-right font-medium text-[#211713]/80">
              {therapist.availability || t('By appointment')}
            </dd>
          </div>
        </dl>

        <div className="mt-5">
          <WhatsAppButton
            message={whatsappMessage}
            label={t('Book via WhatsApp')}
            variant="outline"
            size="sm"
            className="w-full"
            ariaLabel={
              language === 'ar'
                ? `احجزوا موعدًا مع ${displayName} عبر واتساب`
                : `Book an appointment with ${displayName} via WhatsApp`
            }
          />
        </div>
      </div>
    </article>
  );
}
