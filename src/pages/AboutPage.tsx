import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { SEOHead } from '../components/SEOHead';

export function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SEOHead
        title={t.about.pageTitle}
        description={t.about.pageSub}
      />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-3xl space-y-4 mb-16">
          <p className="text-[12px] text-[#6B2130] font-medium">
            {CLINIC_CONFIG.city[lang]}
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.08] text-[#1E1B19]">
            {t.about.pageTitle}
          </h1>
          <p className="text-[16px] leading-relaxed text-[#5E5650]">
            {t.about.pageSub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden border border-[#E3DBD2] bg-[#F1ECE6]">
              <EditorialImage
                src={CLINIC_IMAGES.doctorConsult}
                alt="Illustration d'une consultation dermatologique"
                className="w-full h-full object-cover object-top aspect-[3/4]"
              />
            </div>
            <p className="text-[12px] text-[#5E5650]">
              {lang === 'ar'
                ? 'صورة تحريرية توضيحية للاستشارة الجلدية (ليست صورة شخصية للطبيبة).'
                : lang === 'en'
                ? 'Editorial dermatology consultation visual (not a personal portrait).'
                : 'Photographie éditoriale d’illustration (portrait personnel authentique sur demande du cabinet).'}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-[#1E1B19]">
                {t.about.bioTitle}
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#4A433E]">
                {t.about.bioP1}
              </p>
              <p className="text-[15px] leading-[1.8] text-[#4A433E]">
                {t.about.bioP2}
              </p>
              <p className="text-[13px] leading-relaxed text-[#5E5650] bg-[#F1ECE6] p-4 border border-[#E3DBD2]">
                {t.about.credentialsNote}
              </p>
            </div>

            <dl className="divide-y divide-[#E3DBD2] border-y border-[#E3DBD2] text-[14px]">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#5E5650]">{t.contact.addressTitle}</dt>
                <dd className="sm:col-span-2 text-[#1E1B19] flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#6B2130] shrink-0 mt-0.5" />
                  <span>{CLINIC_CONFIG.address[lang]}</span>
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#5E5650]">{t.contact.phoneTitle}</dt>
                <dd className="sm:col-span-2">
                  <a
                    href={CLINIC_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 text-[#1E1B19] hover:text-[#6B2130] tabular-nums font-medium"
                  >
                    <Phone className="w-4 h-4 text-[#6B2130]" />
                    <span>{CLINIC_CONFIG.phoneDisplay}</span>
                  </a>
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#5E5650]">{t.contact.emailTitle}</dt>
                <dd className="sm:col-span-2">
                  <a
                    href={CLINIC_CONFIG.emailHref}
                    className="inline-flex items-center gap-2 text-[#1E1B19] hover:text-[#6B2130]"
                  >
                    <Mail className="w-4 h-4 text-[#6B2130]" />
                    <span>{CLINIC_CONFIG.email}</span>
                  </a>
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#5E5650]">{t.booking.langLabel}</dt>
                <dd className="sm:col-span-2 text-[#1E1B19]">
                  {CLINIC_CONFIG.languagesSpoken[lang]}
                </dd>
              </div>
            </dl>

            {/* Authentic supplied plaque photograph */}
            <figure className="space-y-3 pt-4">
              <div className="max-w-md border border-[#E3DBD2] bg-white p-2">
                <EditorialImage
                  src={CLINIC_IMAGES.verifiedPlaque}
                  alt="Plaque officielle des spécialités du Dr Ahlam Asriri"
                  className="w-full h-auto object-contain"
                />
              </div>
              <figcaption className="text-[12px] text-[#5E5650] max-w-md">
                {t.about.plaqueCaption}
              </figcaption>
            </figure>

            <div className="pt-2">
              <Link
                to="/rendez-vous"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium bg-[#6B2130] text-white hover:bg-[#501723] transition-colors"
              >
                <span>{t.nav.book}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
