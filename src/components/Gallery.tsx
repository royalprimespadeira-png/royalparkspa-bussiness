'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaTimes,
} from 'react-icons/fa';
import { GALLERY_ITEMS } from '@/data/gallery';
import { localizeGalleryItem } from '@/data/localizedData';
import { SpaImage } from './SpaImage';
import { useLanguage } from '@/i18n/LanguageProvider';
import { formatCopy } from '@/i18n/copy';

export function Gallery() {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === (language === 'ar' ? 'ArrowRight' : 'ArrowLeft')) {
        showPrevious();
      }
      if (event.key === (language === 'ar' ? 'ArrowLeft' : 'ArrowRight')) {
        showNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, language, showPrevious, showNext]);

  const activeItem =
    activeIndex !== null
      ? localizeGalleryItem(GALLERY_ITEMS[activeIndex], language)
      : null;

  return (
    <section
      id="gallery"
      className="border-t border-[#211713]/8 bg-[#FAF7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
              {t('Inside Our Sanctuary')}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] text-[#211713]">
              {t('Spaces Crafted for Calm')}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#211713]/72">
              {t(
                'Preview our serene treatment suites, warm marble hammam chamber, and tranquil wellness lounge in Port Saeed, Deira. Select any image to view closer.'
              )}
            </p>
          </div>
          <p className="text-xs text-[#211713]/60 tabular-nums">
            {formatCopy(language, '{count} sanctuary views', {
              count: GALLERY_ITEMS.length,
            })}
          </p>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((galleryItem, idx) => {
            const item = localizeGalleryItem(galleryItem, language);
            return (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-sm border border-[#211713]/10 bg-white"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={formatCopy(language, 'Open full view of {title}', {
                  title: item.title,
                })}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EFE9DF] text-left"
              >
                <SpaImage
                  src={item.image}
                  alt={item.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  fallbackTitle={item.title}
                />
                <span
                  aria-hidden="true"
                  className="gallery-zoom-button pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#211713]/75 text-[#FAF7F2] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <FaExpand className="h-4 w-4" />
                </span>
              </button>
              <figcaption className="p-5">
                <p className="text-xs font-medium text-[#8E285D]">{item.spaceLabel}</p>
                <h3 className="mt-1 font-serif text-xl font-medium text-[#211713]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#211713]/70">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211713]/90 p-4 backdrop-blur-xs sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-[#FAF7F2]/15 bg-[#211713] text-[#FAF7F2] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#FAF7F2]/12 px-5 py-3.5">
              <div className="flex items-center gap-3 text-xs text-[#FAF7F2]/75 tabular-nums">
                <span>
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <span aria-hidden="true" className="text-[#D5B38A]">
                  ·
                </span>
                <span className="text-[#D5B38A]">{activeItem.spaceLabel}</span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t('Close gallery lightbox')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#FAF7F2]/80 hover:bg-[#FAF7F2]/10 hover:text-white transition-colors"
              >
                <FaTimes className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative aspect-[4/3] w-full bg-[#17100D]">
              <SpaImage
                src={activeItem.image}
                alt={activeItem.alt}
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain"
                fallbackTitle={activeItem.title}
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label={t('Previous gallery image')}
                className="gallery-previous-button absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#211713]/75 text-[#FAF7F2] hover:bg-[#8E285D] transition-colors"
              >
                <FaChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label={t('Next gallery image')}
                className="gallery-next-button absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#211713]/75 text-[#FAF7F2] hover:bg-[#8E285D] transition-colors"
              >
                <FaChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Caption */}
            <div className="border-t border-[#FAF7F2]/12 px-5 py-4 sm:px-6">
              <h3 className="font-serif text-xl font-medium text-[#FAF7F2]">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#FAF7F2]/75">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
