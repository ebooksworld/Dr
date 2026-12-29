import { useState } from 'react';
import { Phone, Mail, MapPin, ExternalLink, Clock } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';
import { ClinicMapSection } from '../components/ClinicMapSection';
import { SEOHead } from '../components/SEOHead';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${CLINIC_CONFIG.email}?subject=${encodeURIComponent(
      subject || `Demande de renseignement — ${name}`
    )}&body=${encodeURIComponent(`De: ${name}\n\n${body}`)}`;
    window.location.href = mailto;
  };

  return (
    <>
      <SEOHead title={t.contact.title} description={t.contact.subtitle} />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-2xl space-y-4 mb-14">
          <p className="text-[12px] text-[#5E1A29] font-medium">
            {CLINIC_CONFIG.city[lang]}
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#171412]">
            {t.contact.title}
          </h1>
          <p className="text-[15px] leading-relaxed text-[#5A524B]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-8">
            <dl className="divide-y divide-[#DED5C9] border-y border-[#DED5C9]">
              <div className="py-6 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#5E1A29] shrink-0 mt-1" />
                <div className="space-y-2">
                  <dt className="text-[12px] text-[#5A524B]">{t.contact.addressTitle}</dt>
                  <dd className="text-[15px] text-[#171412] leading-relaxed">
                    {CLINIC_CONFIG.address[lang]}
                  </dd>
                  <a
                    href={CLINIC_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5E1A29] hover:underline"
                  >
                    <span>{t.contact.directions}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#5E1A29] shrink-0 mt-1" />
                <div className="space-y-1">
                  <dt className="text-[12px] text-[#5A524B]">{t.contact.phoneTitle}</dt>
                  <dd>
                    <a
                      href={CLINIC_CONFIG.phoneHref}
                      className="text-[17px] font-medium text-[#171412] hover:text-[#5E1A29] tabular-nums"
                    >
                      {CLINIC_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#5E1A29] shrink-0 mt-1" />
                <div className="space-y-1">
                  <dt className="text-[12px] text-[#5A524B]">{t.contact.emailTitle}</dt>
                  <dd>
                    <a
                      href={CLINIC_CONFIG.emailHref}
                      className="text-[15px] text-[#171412] hover:text-[#5E1A29]"
                    >
                      {CLINIC_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#5E1A29] shrink-0 mt-1" />
                <div className="space-y-1">
                  <dt className="text-[12px] text-[#5A524B]">{t.contact.hoursTitle}</dt>
                  <dd className="text-[14px] text-[#4C443E]">
                    {CLINIC_CONFIG.hoursNote[lang]}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#DED5C9] p-7 md:p-10 shadow-[0_8px_30px_rgba(23,20,18,0.04)]">
            <h2 className="font-serif text-2xl md:text-3xl text-[#171412] mb-6">
              {t.contact.formTitle}
            </h2>
            <form onSubmit={handleCompose} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-[13px] font-medium text-[#171412]">
                  {t.booking.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-[14px] bg-[#F7F3EE] border border-[#DED5C9] focus:outline-none focus:border-[#5E1A29]"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[13px] font-medium text-[#171412]">
                  {lang === 'ar' ? 'الموضوع' : lang === 'en' ? 'Subject' : 'Objet'}
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-[14px] bg-[#F7F3EE] border border-[#DED5C9] focus:outline-none focus:border-[#5E1A29]"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[13px] font-medium text-[#171412]">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-[14px] bg-[#F7F3EE] border border-[#DED5C9] focus:outline-none focus:border-[#5E1A29]"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#5E1A29] text-white text-[14px] font-medium hover:bg-[#45121E] transition-colors cursor-pointer"
              >
                {t.contact.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </section>

      <ClinicMapSection />
    </>
  );
}
