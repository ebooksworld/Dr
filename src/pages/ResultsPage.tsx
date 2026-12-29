import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { CLINIC_IMAGES } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SEOHead } from '../components/SEOHead';

interface PreviewCase {
  id: string;
  category: 'acne' | 'pigmentation' | 'laser' | 'rejuvenation';
  title: { fr: string; ar: string; en: string };
  desc: { fr: string; ar: string; en: string };
  beforeSrc: string;
  afterSrc: string;
  beforeFilter: string;
}

const PREVIEW_CASES: PreviewCase[] = [
  {
    id: 'preview-texture',
    category: 'acne',
    title: {
      fr: 'Aperçu interface — Grain de peau & Acné',
      ar: 'معاينة الواجهة — ملمس البشرة وحب الشباب',
      en: 'Interface preview — Texture & Acne',
    },
    desc: {
      fr: 'Illustration de démonstration montrant le fonctionnement du comparateur avant/après. Ne représente pas un cas patient réel.',
      ar: 'صورة توضيحية لاستعراض أداة المقارنة فقط. لا تمثل حالة مريض حقيقية.',
      en: 'Demonstration illustration showing the interactive comparison tool. Does not represent a real patient case.',
    },
    beforeSrc: CLINIC_IMAGES.acneTexture,
    afterSrc: CLINIC_IMAGES.acneTexture,
    beforeFilter: 'contrast-[1.08] saturate-[1.12] brightness-[0.94]',
  },
  {
    id: 'preview-tone',
    category: 'pigmentation',
    title: {
      fr: 'Aperçu interface — Homogénéité du teint',
      ar: 'معاينة الواجهة — توحد لون البشرة',
      en: 'Interface preview — Tone & Pigmentation',
    },
    desc: {
      fr: 'Gabarit interactif réservé aux futures photographies standardisées prises au cabinet avec consentement écrit du patient.',
      ar: 'قالب تفاعلي مخصص للصور السريرية المعتمدة مستقبلاً بموافقة كتابية من المريض.',
      en: 'Interactive layout reserved for future standardized in-clinic photographs with written patient consent.',
    },
    beforeSrc: CLINIC_IMAGES.pigmentationTone,
    afterSrc: CLINIC_IMAGES.pigmentationTone,
    beforeFilter: 'contrast-[1.12] saturate-[0.9] brightness-[0.92]',
  },
  {
    id: 'preview-hydration',
    category: 'rejuvenation',
    title: {
      fr: 'Aperçu interface — Éclat & Hydratation',
      ar: 'معاينة الواجهة — الإشراقة والترطيب',
      en: 'Interface preview — Radiance & Hydration',
    },
    desc: {
      fr: 'Espace prêt pour les cas autorisés de mésothérapie, PRP ou peelings médicaux.',
      ar: 'مساحة جاهزة لنشر الحالات المرخصة للميزوثيرابي أو البلازما أو التقشير الطبي.',
      en: 'Ready slot for authorized mesotherapy, PRP, or chemical peel documentation.',
    },
    beforeSrc: CLINIC_IMAGES.mesotherapyGlow,
    afterSrc: CLINIC_IMAGES.mesotherapyGlow,
    beforeFilter: 'saturate-[0.72] brightness-[0.9]',
  },
];

export function ResultsPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<'all' | PreviewCase['category']>('all');

  const filtered =
    filter === 'all'
      ? PREVIEW_CASES
      : PREVIEW_CASES.filter((item) => item.category === filter);

  const tabs: Array<{ key: 'all' | PreviewCase['category']; label: string }> = [
    { key: 'all', label: t.results.allFilter },
    {
      key: 'acne',
      label: lang === 'ar' ? 'حب الشباب' : lang === 'en' ? 'Acne' : 'Acné',
    },
    {
      key: 'pigmentation',
      label: lang === 'ar' ? 'التصبغات' : lang === 'en' ? 'Pigmentation' : 'Pigmentation',
    },
    {
      key: 'rejuvenation',
      label: lang === 'ar' ? 'التجديد' : lang === 'en' ? 'Rejuvenation' : 'Rajeunissement',
    },
  ];

  return (
    <>
      <SEOHead title={t.results.title} description={t.results.subtitle} />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-3xl space-y-4 mb-10">
          <p className="text-[12px] text-[#6B2130] font-medium">
            {t.home.resultsKicker}
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#1E1B19]">
            {t.results.title}
          </h1>
          <p className="text-[15px] md:text-[16px] leading-relaxed text-[#5E5650]">
            {t.results.subtitle}
          </p>
        </div>

        {/* Strict Medical Authenticity Notice */}
        <div className="flex items-start gap-3 bg-[#F1ECE6] border border-[#E3DBD2] p-5 mb-12 max-w-4xl">
          <ShieldAlert className="w-5 h-5 text-[#6B2130] shrink-0 mt-0.5" />
          <p className="text-[13px] md:text-[14px] leading-relaxed text-[#4A433E]">
            {t.results.banner}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 text-[13px] transition-colors cursor-pointer border ${
                filter === tab.key
                  ? 'bg-[#6B2130] border-[#6B2130] text-white font-medium'
                  : 'bg-white border-[#E3DBD2] text-[#5E5650] hover:border-[#1E1B19] hover:text-[#1E1B19]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="text-[12px] text-[#5E5650] mb-6">{t.results.sliderHint}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {filtered.map((item) => (
            <article key={item.id} className="space-y-4">
              <BeforeAfterSlider
                beforeSrc={item.beforeSrc}
                afterSrc={item.afterSrc}
                beforeAlt={`${item.title[lang]} — ${t.results.beforeLabel}`}
                afterAlt={`${item.title[lang]} — ${t.results.afterLabel}`}
                beforeLabel={t.results.beforeLabel}
                afterLabel={t.results.afterLabel}
                filterClassName={item.beforeFilter}
              />
              <div className="space-y-1.5">
                <h2 className="font-serif text-2xl text-[#1E1B19]">
                  {item.title[lang]}
                </h2>
                <p className="text-[14px] text-[#5E5650] leading-relaxed">
                  {item.desc[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-[#E3DBD2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[14px] text-[#5E5650]">
            {lang === 'ar'
              ? 'تُناقش النتائج الواقعية دائماً خلال الاستشارة الطبية الشخصية.'
              : lang === 'en'
              ? 'Realistic expectations are always discussed individually during consultation.'
              : 'Les résultats attendus et réalistes sont toujours discutés lors d’une consultation médicale.'}
          </p>
          <Link
            to="/rendez-vous"
            className="inline-flex items-center justify-center px-6 py-3 text-[13px] font-medium bg-[#6B2130] text-white hover:bg-[#501723] transition-colors whitespace-nowrap"
          >
            {t.nav.book}
          </Link>
        </div>
      </section>
    </>
  );
}
