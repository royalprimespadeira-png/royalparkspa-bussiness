'use client';

import { useState, type FormEvent } from 'react';
import {
  FaCheckCircle,
  FaEnvelope,
  FaExternalLinkAlt,
  FaLocationArrow,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from 'react-icons/fa';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/data/siteConfig';
import { SPA_SERVICES } from '@/data/services';
import { localizeService } from '@/data/localizedData';
import { CallButton } from './CallButton';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '@/i18n/LanguageProvider';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const { language, t } = useLanguage();
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = t('Please enter your name.');
    }
    const cleanPhone = values.phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || cleanPhone.length < 7 || !/^[+]?[0-9]+$/.test(cleanPhone)) {
      nextErrors.phone = t('Please enter a valid phone or WhatsApp number.');
    }
    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      nextErrors.email = t('Please enter a valid email address.');
    }
    if (!values.message.trim() || values.message.trim().length < 8) {
      nextErrors.message = t(
        'Please share a brief note about your preferred visit or enquiry.'
      );
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedWhatsAppUrl(null);
      return;
    }

    const selectedService = SPA_SERVICES.find(
      (service) => service.name === values.service
    );
    const displayService = selectedService
      ? localizeService(selectedService, language).name
      : values.service;
    const lines =
      language === 'ar'
        ? [
            'مرحبًا رويال بارك سبا،',
            `الاسم: ${values.name.trim()}`,
            `الهاتف: ${values.phone.trim()}`,
            values.email.trim() ? `البريد الإلكتروني: ${values.email.trim()}` : null,
            displayService ? `العلاج المطلوب: ${displayService}` : null,
            `الرسالة: ${values.message.trim()}`,
          ].filter(Boolean)
        : [
            'Hello Royal Park Spa,',
            `Name: ${values.name.trim()}`,
            `Phone: ${values.phone.trim()}`,
            values.email.trim() ? `Email: ${values.email.trim()}` : null,
            displayService ? `Treatment of Interest: ${displayService}` : null,
            `Message: ${values.message.trim()}`,
          ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setPreparedWhatsAppUrl(url);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#211713]/8 bg-[#FAF7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
            {t('Visit & Enquiries')}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-medium leading-[1.12] text-[#211713]">
            {t('Contact Royal Park Spa in Deira')}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#211713]/72">
            {t(
              'Conveniently located inside The Park Hotel in Port Saeed, Deira. Reach our reception directly by phone, WhatsApp, or email to confirm appointment availability and directions.'
            )}
          </p>
        </div>

        {/* 3 Premium Contact Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Address */}
          <div className="flex flex-col justify-between rounded-sm border border-[#211713]/10 bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#8E285D]">
                  {t('Location')}
                </span>
                <FaMapMarkerAlt className="h-5 w-5 text-[#211713]/65" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#211713]">
                {t('Our Address')}
              </h3>
              <address className="mt-3 not-italic text-sm leading-[1.7] text-[#211713]/75">
                {t(SITE_CONFIG.address.street)}
                <br />
                {t(SITE_CONFIG.address.district)}, {t(SITE_CONFIG.address.country)}
              </address>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#211713]/8 pt-4">
              <a
                href={SITE_CONFIG.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#211713] underline decoration-[#D5B38A] underline-offset-4 hover:text-[#8E285D] hover:decoration-[#8E285D]"
              >
                <span>{t('View on Google Maps')}</span>
                <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#8E285D] hover:text-[#731E4A]"
              >
                <FaLocationArrow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Get Directions')}</span>
              </a>
            </div>
          </div>

          {/* Card 2: Phone & WhatsApp */}
          <div className="flex flex-col justify-between rounded-sm border border-[#211713]/10 bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#8E285D]">
                  {t('Direct Reception')}
                </span>
                <FaPhone className="h-5 w-5 text-[#211713]/65" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#211713]">
                {t('Phone & WhatsApp')}
              </h3>
              <p dir="ltr" className="mt-3 text-start text-base font-medium text-[#211713] tabular-nums">
                {SITE_CONFIG.contact.phoneDisplay}
              </p>
              <p className="mt-1.5 text-sm leading-[1.65] text-[#211713]/70">
                {t(
                  'Message or call us directly for current appointment times and treatment guidance.'
                )}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[#211713]/8 pt-4">
              <CallButton label="Call Now" variant="outline" size="sm" className="w-full" />
              <WhatsAppButton
                label="WhatsApp"
                variant="primary"
                size="sm"
                className="w-full"
              />
            </div>
          </div>

          {/* Card 3: Email */}
          <div className="flex flex-col justify-between rounded-sm border border-[#211713]/10 bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#8E285D]">
                  {t('Written Enquiries')}
                </span>
                <FaEnvelope className="h-5 w-5 text-[#211713]/65" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#211713]">
                {t('Email Us')}
              </h3>
              <p className="mt-3 break-all text-sm font-medium text-[#211713]">
                {SITE_CONFIG.contact.email}
              </p>
              <p className="mt-1.5 text-sm leading-[1.65] text-[#211713]/70">
                {t(
                  'Send general enquiries or group spa questions directly to our email inbox.'
                )}
              </p>
            </div>

            <div className="mt-6 border-t border-[#211713]/8 pt-4">
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-sm border border-[#211713]/20 bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#211713] transition-colors hover:border-[#8E285D] hover:text-[#8E285D]"
              >
                <FaEnvelope className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Send Email')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Frontend WhatsApp Enquiry Form */}
        <div className="mt-10 rounded-sm border border-[#211713]/10 bg-white p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E285D]">
                {t('WhatsApp Enquiry Form')}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#211713]">
                {t('Prepare Your Booking Enquiry')}
              </h3>
              <p className="mt-4 text-sm leading-[1.75] text-[#211713]/75">
                {t(
                  'Fill in your details below to format a clean appointment message ready to send straight to our reception on WhatsApp. Because this website runs purely on the frontend without storing form data on an external server, nothing is submitted until you choose to open WhatsApp.'
                )}
              </p>

              <div className="mt-6 border-t border-[#211713]/10 pt-5 text-xs leading-relaxed text-[#211713]/65">
                {t('Prefer speaking directly? Call')}{' '}
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  dir="ltr"
                  className="font-medium text-[#211713] underline decoration-[#D5B38A] underline-offset-4 hover:text-[#8E285D] tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>{' '}
                {t('or email')}{' '}
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="font-medium text-[#211713] underline decoration-[#D5B38A] underline-offset-4 hover:text-[#8E285D]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#211713]"
                    >
                      {t('Full Name')} <span className="text-[#8E285D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={t('Your name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#211713]/20 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm text-[#211713] placeholder:text-[#211713]/40 focus:border-[#8E285D] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#8E285D]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#211713]"
                    >
                      {t('Phone / WhatsApp Number')}{' '}
                      <span className="text-[#8E285D]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone)
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+971 50 000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#211713]/20 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm text-[#211713] placeholder:text-[#211713]/40 focus:border-[#8E285D] focus:bg-white focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#8E285D]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#211713]"
                    >
                      {t('Email Address')}{' '}
                      <span className="font-normal text-[#211713]/50">
                        {t('(optional)')}
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#211713]/20 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm text-[#211713] placeholder:text-[#211713]/40 focus:border-[#8E285D] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#8E285D]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[#211713]"
                    >
                      {t('Treatment of Interest')}{' '}
                      <span className="font-normal text-[#211713]/50">
                        {t('(optional)')}
                      </span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#211713]/20 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm text-[#211713] focus:border-[#8E285D] focus:bg-white focus:outline-none"
                    >
                      <option value="">{t('General Wellness Enquiry')}</option>
                      {SPA_SERVICES.map((service) => (
                        <option key={service.slug} value={service.name}>
                          {localizeService(service, language).name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#211713]"
                  >
                    {t('Message')} <span className="text-[#8E285D]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={t(
                      'Share your preferred day, time, or any treatment questions...'
                    )}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 w-full rounded-sm border border-[#211713]/20 bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm text-[#211713] placeholder:text-[#211713]/40 focus:border-[#8E285D] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#8E285D]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#8E285D] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#731E4A]"
                  >
                    <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t('Prepare WhatsApp Enquiry')}</span>
                  </button>
                </div>

                {preparedWhatsAppUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-sm border border-[#8E285D]/25 bg-[#FAF7F2] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <FaCheckCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#8E285D]"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#211713]">
                          {t('Your WhatsApp enquiry message is ready.')}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#211713]/70">
                          {t(
                            'Click below to open WhatsApp with your details pre-filled and send directly to Royal Park Spa reception ({phone}).'
                          ).replace('{phone}', SITE_CONFIG.contact.phoneDisplay)}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <a
                            href={preparedWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#211713] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#8E285D] transition-colors"
                          >
                            <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t('Continue to WhatsApp')}</span>
                            <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setPreparedWhatsAppUrl(null);
                              setValues({
                                name: '',
                                phone: '',
                                email: '',
                                service: '',
                                message: '',
                              });
                            }}
                            className="min-h-[40px] px-2 text-xs font-medium text-[#211713]/65 hover:text-[#211713]"
                          >
                            {t('Clear form')}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
