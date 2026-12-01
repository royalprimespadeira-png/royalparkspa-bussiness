'use client';

import Link from 'next/link';
import { FaExternalLinkAlt } from 'react-icons/fa';
import type { SpaService } from '@/data/services';
import { localizeCategory, localizeService } from '@/data/localizedData';
import { SpaImage } from './SpaImage';
import { WhatsAppButton } from './WhatsAppButton';
import { CallButton } from './CallButton';
import { useLanguage } from '@/i18n/LanguageProvider';

interface ServiceCardProps {
  service: SpaService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { language, t } = useLanguage();
  const localizedService = localizeService(service, language);
  const whatsappMessage =
    language === 'ar'
      ? `مرحبًا، أود الاستفسار عن ${localizedService.name} في رويال بارك سبا بديرة والتحقق من المواعيد المتاحة.`
      : `Hello, I would like to enquire about the ${localizedService.name} at Royal Park Spa in Deira and check appointment availability.`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#211713]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5B38A] hover:shadow-[0_14px_34px_-22px_rgba(33,23,19,0.28)]">
      {/* Square crop keeps portraits visible from the head through the knees */}
      <Link
        href={`/services/${service.slug}`}
        aria-label={
          language === 'ar'
            ? `عرض تفاصيل ${localizedService.name}`
            : `View details for ${localizedService.name}`
        }
        className="relative block aspect-square w-full overflow-hidden bg-[#EFE9DF]"
      >
        <SpaImage
          src={service.image}
          alt={localizedService.imageAlt}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          fallbackTitle={localizedService.name}
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        {/* Clean Unboxed Metadata Line (Zero Pill Clutter) */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#211713]/60">
          <span className="font-medium text-[#8E285D]">
            {localizeCategory(service.category, language)}
          </span>
          <span aria-hidden="true" className="text-[#D5B38A]">
            ·
          </span>
          <span>{localizedService.duration ?? t('Duration on enquiry')}</span>
          {typeof service.rating === 'number' && (
            <>
              <span aria-hidden="true" className="text-[#D5B38A]">
                ·
              </span>
              <span className="tabular-nums">{service.rating.toFixed(1)}</span>
            </>
          )}
        </div>

        {/* Service Title */}
        <h3 className="mt-2 font-serif text-[22px] font-medium leading-[1.2] text-[#211713]">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-start gap-1 transition-colors duration-150 hover:text-[#8E285D]"
          >
            <span>{localizedService.name}</span>
          </Link>
        </h3>

        {/* Description */}
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-[1.6] text-[#211713]/72">
          {localizedService.shortDescription}
        </p>

        {/* Details Link */}
        <div className="mt-3 pt-1">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#211713]/80 underline decoration-[#D5B38A] underline-offset-4 transition-colors hover:text-[#8E285D] hover:decoration-[#8E285D]"
          >
            <span>{t('View treatment details')}</span>
            <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Action Row */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#211713]/8 pt-3">
          <WhatsAppButton
            message={whatsappMessage}
            label={t('WhatsApp')}
            variant="primary"
            size="sm"
            className="w-full"
            ariaLabel={
              language === 'ar'
                ? `استفسر عن ${localizedService.name} عبر واتساب`
                : `Enquire about ${localizedService.name} on WhatsApp`
            }
          />
          <CallButton
            label={t('Call')}
            variant="outline"
            size="sm"
            className="w-full"
            ariaLabel={
              language === 'ar'
                ? `اتصل برويال بارك سبا للاستفسار عن ${localizedService.name}`
                : `Call Royal Park Spa about ${localizedService.name}`
            }
          />
        </div>
      </div>
    </article>
  );
}
