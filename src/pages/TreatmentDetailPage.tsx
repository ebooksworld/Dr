import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { CLINIC_CONFIG } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { SEOHead } from '../components/SEOHead';

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();

  const treatment = TREATMENTS.find((tr) => tr.slug === slug);

  if (!treatment) {
    return (
      <section className="max-w-4xl mx-auto px-6 md:px-10 py-24 text-center space-y-6">
        <h1 className="font-serif text-4xl text-[#1E1B19]">
          {lang === 'ar'
            ? 'العلاج غير موجود'
            : lang === 'en'
            ? 'Treatment not found'
            : 'Soin introuvable'}
        </h1>
        <Link
          to="/dermatologie"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#6B2130] text-white text-sm font-medium"
        >
          <span>{t.home.allTreatments}</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      <SEOHead
        title={treatment.title[lang]}
        description={treatment.shortDesc[lang]}
      />

      <article>
        {/* Hero */}
        <section className="border-b border-[#E3DBD2] bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
            <Link
              to="/dermatologie"
              className="inline-flex items-center gap-2 text-[13px] text-[#5E5650] hover:text-[#6B2130] mb-8 transition-colors"
            >
              <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              <span>{t.home.allTreatments}</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-[12px] text-[#6B2130] font-medium tabular-nums">
                  {treatment.index}. · {treatment.subtitle[lang]}
                </p>
                <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#1E1B19]">
                  {treatment.title[lang]}
                </h1>
                <p className="text-[15px] md:text-[16px] leading-[1.8] text-[#4A433E]">
                  {treatment.intro[lang]}
                </p>
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/rendez-vous?service=${encodeURIComponent(treatment.title[lang])}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium bg-[#6B2130] text-white hover:bg-[#501723] transition-colors"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </Link>
                  <a
                    href={CLINIC_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium border border-[#E3DBD2] text-[#1E1B19] hover:border-[#6B2130] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#6B2130]" />
                    <span>{CLINIC_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] overflow-hidden border border-[#E3DBD2] bg-[#F1ECE6]">
                  <EditorialImage
                    src={treatment.heroImage}
                    alt={treatment.title[lang]}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl text-[#1E1B19]">
                  {lang === 'ar'
                    ? 'ما يشمله الإجراء'
                    : lang === 'en'
                    ? 'What this treatment involves'
                    : 'Ce que comprend la prise en charge'}
                </h2>
                <ul className="divide-y divide-[#E3DBD2] border-y border-[#E3DBD2]">
                  {treatment.whatItInvolves[lang].map((line, i) => (
                    <li
                      key={i}
                      className="py-3.5 text-[15px] text-[#4A433E] flex items-start gap-3"
                    >
                      <span className="text-[#6B2130] tabular-nums text-[13px] pt-0.5">
                        0{i + 1}.
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-3xl text-[#1E1B19]">
                  {lang === 'ar'
                    ? 'الأهداف العامة المتوقعة'
                    : lang === 'en'
                    ? 'General potential benefits'
                    : 'Objectifs généraux recherchés'}
                </h2>
                <ul className="space-y-3 text-[15px] text-[#4A433E]">
                  {treatment.benefits[lang].map((line, i) => (
                    <li key={i} className="leading-relaxed">
                      — {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E3DBD2] p-7 space-y-3">
                <h3 className="font-serif text-2xl text-[#1E1B19]">
                  {lang === 'ar'
                    ? 'ما يمكن توقعه'
                    : lang === 'en'
                    ? 'What to expect'
                    : 'À quoi s’attendre'}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#5E5650]">
                  {treatment.whatToExpect[lang]}
                </p>
              </div>

              <div className="bg-[#F1ECE6] border border-[#E3DBD2] p-7 space-y-3">
                <h3 className="font-serif text-2xl text-[#1E1B19]">
                  {lang === 'ar'
                    ? 'الاحتياطات الطبية'
                    : lang === 'en'
                    ? 'Medical precautions'
                    : 'Précautions importantes'}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4A433E]">
                  {treatment.precautions[lang]}
                </p>
              </div>

              <p className="text-[12px] text-[#5E5650] leading-relaxed">
                {lang === 'ar'
                  ? 'ملاحظة: لا توجد نتائج مضمونة أو موحدة بين المرضى. يتم تحديد ملاءمة العلاج والتكلفة بعد الفحص الطبي.'
                  : lang === 'en'
                  ? 'Notice: Outcomes vary by individual and are never guaranteed. Treatment suitability and fees are confirmed during medical consultation.'
                  : 'Remarque : les résultats varient selon chaque patient et ne sont jamais garantis. L’indication médicale et le tarif sont confirmés lors de la consultation.'}
              </p>
            </aside>
          </div>
        </section>
      </article>
    </>
  );
}
