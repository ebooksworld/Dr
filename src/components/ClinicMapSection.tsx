import { MapPin, Phone, Mail, ExternalLink, Clock, Calendar, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';

export function ClinicMapSection() {
  const { lang, t } = useLanguage();

  // Only render a WhatsApp button when an actual mobile WhatsApp number exists
  // (never attach WhatsApp to the 0522 landline).
  const whatsappHref = buildWhatsAppUrl(
    lang === 'ar'
      ? 'السلام عليكم، أود الاستفسار عن موعد في عيادة الدكتورة أحلام عسريري.'
      : lang === 'en'
      ? 'Hello, I would like to inquire about an appointment with Dr Ahlam Asriri.'
      : 'Bonjour, je souhaite me renseigner pour un rendez-vous au Cabinet du Dr Ahlam Asriri.'
  );

  const mapEmbedUrl =
    'https://maps.google.com/maps?q=179+Boulevard+Reda+Guedira+Pharmacie+Adiba+Casablanca+Morocco&t=&z=16&ie=UTF8&iwloc=&output=embed';

  return (
    <section
      id="localisation"
      className="bg-[#171412] text-[#F7F3EE] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[12px] text-[#C9A97E] font-medium">
              {lang === 'ar'
                ? 'الموقع والوصول'
                : lang === 'en'
                ? 'Location & Directions'
                : 'Accès au Cabinet · Casablanca'}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.08] text-white">
              {lang === 'ar'
                ? 'تفضلوا بزيارتنا في الدار البيضاء'
                : lang === 'en'
                ? 'Visit Dr Ahlam Asriri’s Clinic'
                : 'Trouver le Cabinet du Dr Ahlam Asriri'}
            </h2>
          </div>

          <a
            href={CLINIC_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#C9A97E] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.contact.directions}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Embedded Google Map */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-[#231F1C] min-h-[360px] md:min-h-[440px]">
            <iframe
              title="Localisation Cabinet Dr Ahlam Asriri Casablanca"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[360px] md:min-h-[440px] border-0 grayscale-[25%] contrast-[1.04]"
              allowFullScreen
            />
          </div>

          {/* Sleek Dark Architectural Contact Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-[#211D1A] border border-white/10 p-7 md:p-9 flex flex-col justify-between gap-8">
            <dl className="space-y-6 text-[14px]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C9A97E] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div className="space-y-1">
                  <dt className="text-[12px] text-[#A99E93]">{t.contact.addressTitle}</dt>
                  <dd className="text-white leading-relaxed">{CLINIC_CONFIG.address[lang]}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#C9A97E] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div className="space-y-1">
                  <dt className="text-[12px] text-[#A99E93]">
                    {lang === 'ar'
                      ? 'الهاتف الثابت للعيادة'
                      : lang === 'en'
                      ? 'Clinic Landline'
                      : 'Téléphone fixe du cabinet'}
                  </dt>
                  <dd>
                    <a
                      href={CLINIC_CONFIG.phoneHref}
                      className="text-lg font-medium text-white hover:text-[#C9A97E] transition-colors tabular-nums"
                    >
                      {CLINIC_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#C9A97E] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div className="space-y-1">
                  <dt className="text-[12px] text-[#A99E93]">{t.contact.emailTitle}</dt>
                  <dd>
                    <a
                      href={CLINIC_CONFIG.emailHref}
                      className="text-[#E6DDD3] hover:text-white transition-colors"
                    >
                      {CLINIC_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#C9A97E] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div className="space-y-1">
                  <dt className="text-[12px] text-[#A99E93]">{t.contact.hoursTitle}</dt>
                  <dd className="text-[#D4CAC0] text-[13px] leading-relaxed">
                    {CLINIC_CONFIG.hoursNote[lang]}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Primary Actions Below Details — WhatsApp strictly omitted when only landline 0522 exists */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#5E1A29] text-white text-[13px] font-medium hover:bg-[#7A2438] transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.hero.ctaCall}</span>
                </a>
                <Link
                  to="/rendez-vous"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#171412] text-[13px] font-medium hover:bg-[#EDE6DD] transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.nav.book}</span>
                </Link>
              </div>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/20 text-white text-[13px] font-medium hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? 'التواصل عبر واتساب'
                      : lang === 'en'
                      ? 'Message on WhatsApp'
                      : 'Discuter sur WhatsApp'}
                  </span>
                </a>
              )}

              <p className="text-[11px] text-[#9E9388] leading-relaxed">
                {lang === 'ar'
                  ? 'ملاحظة: الرقم 0522 هو هاتف ثابت فقط، لذلك لم نربطه بزر واتساب حفاظاً على مصداقية التواصل.'
                  : lang === 'en'
                  ? 'Note: The listed 0522 number is a landline only, so no WhatsApp button is linked to it.'
                  : 'Note : le numéro 0522 étant une ligne fixe, aucun lien WhatsApp fictif n’y est rattaché.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
