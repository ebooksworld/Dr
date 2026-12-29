import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Phone, CheckCircle2, Copy, Check } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../config/clinic';
import { TREATMENTS } from '../data/treatments';
import { useLanguage } from '../context/LanguageContext';
import { SEOHead } from '../components/SEOHead';

const schema = z.object({
  service: z.string().min(1, 'Veuillez choisir un motif'),
  preferredDate: z.string().min(1, 'Veuillez choisir une date souhaitée'),
  preferredTime: z.string().min(1, 'Veuillez choisir un créneau'),
  fullName: z.string().min(2, 'Nom requis (2 caractères minimum)'),
  phone: z.string().min(8, 'Numéro de téléphone invalide'),
  language: z.enum(['fr', 'ar', 'en']),
  message: z.string().max(1000).optional(),
});

type BookingFormValues = z.infer<typeof schema>;

interface SubmittedRecord extends BookingFormValues {
  id: string;
  createdAt: string;
}

export function BookingPage() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);
  const [copied, setCopied] = useState(false);

  const preselected = searchParams.get('service') || '';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: preselected || TREATMENTS[0].title[lang],
      preferredDate: '',
      preferredTime: 'Matin / Morning',
      fullName: '',
      phone: '',
      language: lang,
      message: '',
    },
  });

  useEffect(() => {
    setValue('language', lang);
  }, [lang, setValue]);

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        request?: SubmittedRecord;
        error?: string;
      };
      if (!res.ok || !data.request) {
        setSubmitError(
          data.error ||
            'Erreur lors de l’envoi. Veuillez appeler le +212 5 22 56 20 13.'
        );
      } else {
        setSubmitted(data.request);
        try {
          const prev = JSON.parse(
            localStorage.getItem('asriri_requests') || '[]'
          ) as SubmittedRecord[];
          localStorage.setItem(
            'asriri_requests',
            JSON.stringify([data.request, ...prev].slice(0, 10))
          );
        } catch {
          // ignore storage quota
        }
      }
    } catch {
      setSubmitError(
        lang === 'ar'
          ? 'تعذر إرسال الطلب. يرجى الاتصال مباشرة بالرقم +212 5 22 56 20 13.'
          : lang === 'en'
          ? 'Unable to submit request. Please call +212 5 22 56 20 13.'
          : 'Impossible d’envoyer la demande. Veuillez appeler le +212 5 22 56 20 13.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const summaryText = submitted
    ? `Demande #${submitted.id}\nPatient: ${submitted.fullName}\nTéléphone: ${submitted.phone}\nMotif: ${submitted.service}\nDate souhaitée: ${submitted.preferredDate} (${submitted.preferredTime})${
        submitted.message ? `\nNote: ${submitted.message}` : ''
      }`
    : '';

  const whatsappUrl = submitted ? buildWhatsAppUrl(summaryText) : null;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <SEOHead title={t.booking.title} description={t.booking.subtitle} />

      <section className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-2xl space-y-4 mb-12">
          <p className="text-[12px] text-[#6B2130] font-medium">
            {CLINIC_CONFIG.clinicName[lang]}
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#1E1B19]">
            {t.booking.title}
          </h1>
          <p className="text-[15px] leading-relaxed text-[#5E5650]">
            {t.booking.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-white border border-[#E3DBD2] p-7 md:p-10">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3 text-[#6B2130]">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="font-serif text-2xl md:text-3xl text-[#1E1B19]">
                      {t.booking.successTitle}
                    </h2>
                    <p className="text-[12px] text-[#5E5650] tabular-nums">
                      Ref. {submitted.id}
                    </p>
                  </div>
                </div>

                <p className="text-[14px] leading-relaxed text-[#4A433E]">
                  {t.booking.successBody}
                </p>

                <pre className="bg-[#FAF8F5] border border-[#E3DBD2] p-4 text-[13px] text-[#1E1B19] whitespace-pre-wrap font-sans">
                  {summaryText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CLINIC_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#6B2130] text-white text-[13px] font-medium hover:bg-[#501723] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{CLINIC_CONFIG.phoneDisplay}</span>
                  </a>

                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 border border-[#E3DBD2] text-[#1E1B19] text-[13px] font-medium hover:border-[#6B2130] transition-colors"
                    >
                      WhatsApp
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void copySummary()}
                      className="inline-flex items-center gap-2 px-5 py-3 border border-[#E3DBD2] text-[#1E1B19] text-[13px] font-medium hover:border-[#6B2130] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[#6B2130]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                      <span>{copied ? t.booking.copied : t.booking.copySummary}</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="text-[13px] text-[#5E5650] underline hover:text-[#1E1B19] cursor-pointer"
                >
                  {lang === 'ar'
                    ? 'إرسال طلب آخر'
                    : lang === 'en'
                    ? 'Submit another request'
                    : 'Nouvelle demande'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[13px] font-medium text-[#1E1B19]">
                    {t.booking.serviceLabel}
                  </label>
                  <select
                    {...register('service')}
                    className="w-full px-3.5 py-3 text-[14px] bg-[#FAF8F5] border border-[#E3DBD2] text-[#1E1B19] focus:outline-none focus:border-[#6B2130]"
                  >
                    {TREATMENTS.map((tr) => (
                      <option key={tr.slug} value={tr.title[lang]}>
                        {tr.title[lang]}
                      </option>
                    ))}
                    <option value={lang === 'ar' ? 'استشارة أخرى' : lang === 'en' ? 'Other consultation' : 'Autre consultation'}>
                      {lang === 'ar' ? 'استشارة أخرى' : lang === 'en' ? 'Other consultation' : 'Autre consultation'}
                    </option>
                  </select>
                  {errors.service && (
                    <p className="text-[12px] text-[#6B2130]">{errors.service.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-[13px] font-medium text-[#1E1B19]">
                      {t.booking.dateLabel}
                    </label>
                    <input
                      type="date"
                      {...register('preferredDate')}
                      className="w-full px-3.5 py-3 text-[14px] bg-[#FAF8F5] border border-[#E3DBD2] text-[#1E1B19] focus:outline-none focus:border-[#6B2130]"
                    />
                    {errors.preferredDate && (
                      <p className="text-[12px] text-[#6B2130]">{errors.preferredDate.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[13px] font-medium text-[#1E1B19]">
                      {t.booking.timeLabel}
                    </label>
                    <select
                      {...register('preferredTime')}
                      className="w-full px-3.5 py-3 text-[14px] bg-[#FAF8F5] border border-[#E3DBD2] text-[#1E1B19] focus:outline-none focus:border-[#6B2130]"
                    >
                      <option value="Matin / Morning">
                        {lang === 'ar' ? 'صباحاً' : lang === 'en' ? 'Morning' : 'Matinée'}
                      </option>
                      <option value="Après-midi / Afternoon">
                        {lang === 'ar' ? 'بعد الزوال' : lang === 'en' ? 'Afternoon' : 'Après-midi'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-[13px] font-medium text-[#1E1B19]">
                      {t.booking.nameLabel}
                    </label>
                    <input
                      type="text"
                      {...register('fullName')}
                      className="w-full px-3.5 py-3 text-[14px] bg-[#FAF8F5] border border-[#E3DBD2] text-[#1E1B19] focus:outline-none focus:border-[#6B2130]"
                    />
                    {errors.fullName && (
                      <p className="text-[12px] text-[#6B2130]">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[13px] font-medium text-[#1E1B19]">
                      {t.booking.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      placeholder="+212 6 ..."
                      {...register('phone')}
                      className="w-full px-3.5 py-3 text-[14px] bg-[#FAF8F5] border border-[#E3DBD2] text-[#1E1B19] focus:outline-none focus:border-[#6B2130]"
                    />
                    {errors.phone && (
                      <p className="text-[12px] text-[#6B2130]">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[13px] font-medium text-[#1E1B19]">
                    {t.booking.langLabel}
                  </label>
                  <select
                    {...register('language')}
                    className="w-full px-3.5 py-3 text-[14px] bg-[#FAF8F5] border border-[#E3DBD2] text-[#1E1B19] focus:outline-none focus:border-[#6B2130]"
                  >
                    <option value="fr">Français</option>
                    <option value="ar">العربية</option>
                    <option value="en">English</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[13px] font-medium text-[#1E1B19]">
                    {t.booking.msgLabel}
                  </label>
                  <textarea
                    rows={3}
                    {...register('message')}
                    className="w-full px-3.5 py-3 text-[14px] bg-[#FAF8F5] border border-[#E3DBD2] text-[#1E1B19] focus:outline-none focus:border-[#6B2130]"
                  />
                </div>

                {submitError && (
                  <p className="text-[13px] text-[#6B2130] bg-[#6B2130]/5 border border-[#6B2130]/20 p-3">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#6B2130] text-white text-[14px] font-medium hover:bg-[#501723] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {submitting ? t.booking.submitting : t.booking.submit}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F1ECE6] border border-[#E3DBD2] p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#1E1B19]">
                {t.contact.phoneTitle}
              </h2>
              <a
                href={CLINIC_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 text-[17px] font-medium text-[#6B2130] hover:underline tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{CLINIC_CONFIG.phoneDisplay}</span>
              </a>
              <p className="text-[13px] text-[#5E5650] leading-relaxed">
                {CLINIC_CONFIG.hoursNote[lang]}
              </p>
              <p className="text-[12px] text-[#5E5650] pt-3 border-t border-[#E3DBD2] leading-relaxed">
                {t.booking.whatsappPending}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
