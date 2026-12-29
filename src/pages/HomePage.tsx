import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, ChevronDown, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CLINIC_CONFIG, CLINIC_IMAGES, type Language } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';
import { SKIN_CONCERNS } from '../data/concerns';
import { TREATMENTS, type TreatmentCategory } from '../data/treatments';
import { PATIENT_REVIEWS } from '../data/reviews';
import { FAQS } from '../data/faqs';
import { EditorialImage } from '../components/EditorialImage';
import { ReviewCard } from '../components/ReviewCard';
import { ClinicMapSection } from '../components/ClinicMapSection';
import { SEOHead } from '../components/SEOHead';

export function HomePage() {
  const { lang, setLang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TreatmentCategory>('aesthetic');
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);

  const langChoices: Array<{ code: Language; label: string }> = [
    { code: 'fr', label: 'Français' },
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
  ];

  const categoryTabs: Array<{ key: TreatmentCategory; label: string; desc: string }> = [
    {
      key: 'medical',
      label:
        lang === 'ar'
          ? 'طب الجلد العام'
          : lang === 'en'
          ? 'Medical Dermatology'
          : 'Dermatologie Générale',
      desc:
        lang === 'ar'
          ? 'البالغون والأطفال'
          : lang === 'en'
          ? 'Adults & Children'
          : 'Adultes & Enfants',
    },
    {
      key: 'aesthetic',
      label:
        lang === 'ar'
          ? 'الطب التجميلي'
          : lang === 'en'
          ? 'Aesthetic Medicine'
          : 'Esthétique & Cosmétologie',
      desc:
        lang === 'ar'
          ? 'التقشير · البلازما · الفيلر'
          : lang === 'en'
          ? 'Peels · PRP · Injectables'
          : 'Peeling · PRP · Injections',
    },
    {
      key: 'laser',
      label:
        lang === 'ar'
          ? 'الليزر الطبي'
          : lang === 'en'
          ? 'Medical Lasers'
          : 'Lasers Médicaux',
      desc:
        lang === 'ar'
          ? '5 تخصصات بالليزر'
          : lang === 'en'
          ? '5 laser modalities'
          : '5 indications laser',
    },
    {
      key: 'allergology',
      label:
        lang === 'ar'
          ? 'حساسية الجلد'
          : lang === 'en'
          ? 'Allergology'
          : 'Dermato-Allergologie',
      desc:
        lang === 'ar'
          ? 'اختبار الباتش تيست'
          : lang === 'en'
          ? 'Patch Testing'
          : 'Test Épicutané',
    },
  ];

  const tabTreatments = TREATMENTS.filter((tr) => tr.category === activeTab);

  const scrollToExplorer = (tab: TreatmentCategory) => {
    setActiveTab(tab);
    document.getElementById('explorer-soins')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SEOHead
        title="Dermatologie, Lasers & Médecine Esthétique à Casablanca"
        description="Cabinet du Dr Ahlam Asriri à Casablanca : dermatologie générale adultes et enfants, dermatologie esthétique, lasers médicaux et dermato-allergologie."
      />

      {/* 1. MODERN ARCHITECTURAL SPLIT HERO */}
      <section className="relative bg-[#F7F3EE] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-16 md:pt-14 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6 order-2 lg:order-1"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[#DED5C9]">
                <span className="text-[12px] tracking-wide text-[#5E1A29] font-medium">
                  {t.hero.kicker}
                </span>
                <div className="flex items-center gap-3 text-[12px] text-[#5A524B]">
                  {langChoices.map((choice) => (
                    <button
                      key={choice.code}
                      type="button"
                      onClick={() => setLang(choice.code)}
                      className={`cursor-pointer pb-0.5 border-b transition-colors ${
                        lang === choice.code
                          ? 'border-[#5E1A29] text-[#171412] font-medium'
                          : 'border-transparent hover:text-[#171412]'
                      }`}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              </div>

              <h1 className="font-serif text-[clamp(2.55rem,4.7vw,4.35rem)] leading-[1.03] tracking-tight text-[#171412] text-balance">
                {t.hero.title}
              </h1>

              <p className="text-[15px] md:text-[17px] leading-[1.7] text-[#4C443E] max-w-xl">
                {t.hero.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/rendez-vous"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[14px] font-medium bg-[#5E1A29] text-white hover:bg-[#45121E] shadow-[0_10px_28px_rgba(94,26,41,0.22)] transition-all whitespace-nowrap"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </Link>
                <a
                  href="#localisation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-[14px] font-medium bg-white border border-[#DED5C9] text-[#171412] hover:border-[#5E1A29] hover:text-[#5E1A29] transition-colors whitespace-nowrap"
                >
                  <span>
                    {lang === 'ar'
                      ? 'الموقع على الخريطة'
                      : lang === 'en'
                      ? 'View Map'
                      : 'Voir sur la carte'}
                  </span>
                </a>
              </div>

              <div className="pt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#5A524B]">
                <span>{t.hero.verifiedNote}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 text-[#171412] hover:text-[#5E1A29] font-medium tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{CLINIC_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Sculpted Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <div className="relative rounded-[28px] overflow-hidden border border-[#DED5C9] shadow-[0_24px_64px_rgba(23,20,18,0.12)] bg-[#EDE6DD] aspect-[4/3] lg:aspect-[5/5]">
                <EditorialImage
                  src={CLINIC_IMAGES.heroSkin}
                  alt="Peau saine et lumineuse — Cabinet Dr Ahlam Asriri Casablanca"
                  loading="eager"
                  className="w-full h-full object-cover object-[76%_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="font-serif text-xl md:text-2xl leading-tight">
                      {CLINIC_CONFIG.doctorName}
                    </p>
                    <p className="text-[12px] text-white/85">
                      {CLINIC_CONFIG.title[lang]}
                    </p>
                  </div>
                  <Link
                    to="/a-propos"
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white hover:text-[#171412] transition-colors shrink-0"
                    aria-label={t.nav.about}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. DARK OBSIDIAN SPECIALTY STRIP */}
      <section className="bg-[#171412] text-[#F7F3EE] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categoryTabs.map((tab, idx) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => scrollToExplorer(tab.key)}
                className="group text-start py-2 px-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
              >
                <p className="text-[11px] text-[#C9A97E] tabular-nums mb-1">
                  0{idx + 1}.
                </p>
                <p className="font-serif text-xl text-white group-hover:text-[#E6D5BE] transition-colors">
                  {tab.label}
                </p>
                <p className="text-[12px] text-[#A99E93] mt-0.5">{tab.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC BENTO SKIN CONCERNS GRID (Full-bleed photography with measured scrims) */}
      <section className="bg-white border-b border-[#DED5C9]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-[12px] text-[#5E1A29] font-medium">
                {t.home.concernsKicker}
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.08] text-[#171412]">
                {t.home.concernsHeading}
              </h2>
              <p className="text-[15px] text-[#5A524B] leading-relaxed">
                {t.home.concernsBody}
              </p>
            </div>
            <Link
              to="/preoccupations"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#171412] hover:text-[#5E1A29] editorial-link whitespace-nowrap shrink-0"
            >
              <span>{t.home.concernsLink}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {SKIN_CONCERNS.map((concern, index) => {
              const spanClass =
                index === 0
                  ? 'md:col-span-7 min-h-[340px]'
                  : index === 1
                  ? 'md:col-span-5 min-h-[340px]'
                  : index === 2
                  ? 'md:col-span-4 min-h-[300px]'
                  : index === 3
                  ? 'md:col-span-4 min-h-[300px]'
                  : index === 4
                  ? 'md:col-span-4 min-h-[300px]'
                  : 'md:col-span-12 min-h-[260px]';

              return (
                <Link
                  key={concern.id}
                  to={`/soins/${concern.treatmentSlug}`}
                  className={`group relative rounded-2xl overflow-hidden bg-[#EDE6DD] border border-[#DED5C9] ${spanClass} flex flex-col justify-end`}
                >
                  <EditorialImage
                    src={concern.image}
                    alt={concern.title[lang]}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/88 via-[#171412]/35 to-transparent" />
                  <div className="relative z-10 p-6 md:p-8 text-white space-y-2 max-w-xl">
                    <p className="text-[11px] text-[#E6D5BE] tracking-wide">
                      {concern.treatmentLabel[lang]} · {concern.imageNote[lang]}
                    </p>
                    <h3 className="font-serif text-2xl md:text-3xl leading-tight">
                      {concern.title[lang]}
                    </h3>
                    <p className="text-[13px] md:text-[14px] text-white/85 line-clamp-2 leading-relaxed">
                      {concern.summary[lang]}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE TABBED TREATMENT EXPLORER */}
      <section id="explorer-soins" className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-[12px] text-[#5E1A29] font-medium">
            {t.home.medicalKicker}
          </p>
          <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.08] text-[#171412]">
            {lang === 'ar'
              ? 'استكشف تخصصات العيادة المعتمدة'
              : lang === 'en'
              ? 'Explore our verified clinic specialties'
              : 'Explorer nos spécialités vérifiées'}
          </h2>
        </div>

        {/* Sleek Segmented Control */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#EDE6DD] border border-[#DED5C9] w-fit mb-12">
          {categoryTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full text-[13px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.key
                  ? 'bg-[#171412] text-white shadow-sm'
                  : 'text-[#5A524B] hover:text-[#171412]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {tabTreatments.filter((tItem) => tItem.showPhotoOnHome).length > 0 && (
              <div
                className={`grid grid-cols-1 gap-6 ${
                  tabTreatments.filter((tItem) => tItem.showPhotoOnHome).length === 1
                    ? 'md:grid-cols-1 max-w-3xl'
                    : 'md:grid-cols-2'
                }`}
              >
                {tabTreatments
                  .filter((tItem) => tItem.showPhotoOnHome)
                  .map((item) => (
                    <Link
                      key={item.slug}
                      to={`/soins/${item.slug}`}
                      className="group rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 border bg-white border-[#DED5C9] hover:border-[#5E1A29]/50 hover:shadow-[0_14px_40px_rgba(23,20,18,0.06)]"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[#EDE6DD]">
                        <EditorialImage
                          src={item.heroImage}
                          alt={item.title[lang]}
                          loading="eager"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-7 md:p-8 flex-1 flex flex-col justify-between space-y-5">
                        <div className="space-y-2.5">
                          <p className="text-[12px] tabular-nums font-medium text-[#5E1A29]">
                            {item.index}. · {item.subtitle[lang]}
                          </p>
                          <h3 className="font-serif text-2xl md:text-[28px] leading-snug text-[#171412] group-hover:text-[#5E1A29] transition-colors">
                            {item.title[lang]}
                          </h3>
                          <p className="text-[14px] leading-relaxed text-[#5A524B]">
                            {item.shortDesc[lang]}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#171412] group-hover:text-[#5E1A29]">
                          <span>{t.home.viewTreatment}</span>
                          <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>
            )}

            {tabTreatments
              .filter((tItem) => !tItem.showPhotoOnHome)
              .map((item) => (
                <Link
                  key={item.slug}
                  to={`/soins/${item.slug}`}
                  className="group rounded-2xl bg-white border border-[#DED5C9] hover:border-[#5E1A29]/50 p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 shadow-[0_6px_24px_rgba(23,20,18,0.03)]"
                >
                  <div className="space-y-2 max-w-2xl">
                    <p className="text-[12px] tabular-nums font-medium text-[#5E1A29]">
                      {item.index}. · {item.subtitle[lang]}
                    </p>
                    <h3 className="font-serif text-2xl md:text-3xl text-[#171412] group-hover:text-[#5E1A29] transition-colors">
                      {item.title[lang]}
                    </h3>
                    <p className="text-[14px] md:text-[15px] leading-relaxed text-[#5A524B]">
                      {item.shortDesc[lang]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#171412] text-white text-[13px] font-medium group-hover:bg-[#5E1A29] transition-colors whitespace-nowrap shrink-0">
                    <span>{t.home.viewTreatment}</span>
                    <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </span>
                </Link>
              ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 5. DOCTOR & VERIFIED SPECIALTY PLAQUE SHOWCASE */}
      <section className="bg-[#EDE6DD]/70 border-y border-[#DED5C9]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-end">
              <div className="rounded-2xl overflow-hidden border border-[#DED5C9] bg-white shadow-md">
                <EditorialImage
                  src={CLINIC_IMAGES.doctorConsult}
                  alt="Consultation dermatologique — examen clinique"
                  className="w-full h-full object-cover aspect-[3/4] object-top"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DED5C9] bg-white p-2 shadow-md">
                <EditorialImage
                  src={CLINIC_IMAGES.verifiedPlaque}
                  alt="Plaque officielle des spécialités du Dr Ahlam Asriri"
                  className="w-full h-auto object-contain rounded-xl"
                />
                <p className="text-[11px] text-[#5A524B] px-1 pt-2 leading-snug">
                  {lang === 'ar'
                    ? 'اللوحة الرسمية للعيادة'
                    : lang === 'en'
                    ? 'Official clinic plaque'
                    : 'Plaque officielle du cabinet'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-[12px] text-[#5E1A29] font-medium">
                {t.home.doctorKicker}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.09] text-[#171412]">
                {t.home.doctorHeading}
              </h2>
              <p className="text-[15px] md:text-[16px] leading-[1.78] text-[#4C443E]">
                {t.home.doctorBody}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {t.home.approachSteps.map((step) => (
                  <div
                    key={step.index}
                    className="rounded-xl bg-white/85 border border-[#DED5C9] p-4 space-y-1.5"
                  >
                    <p className="font-serif text-2xl text-[#5E1A29] tabular-nums">
                      {step.index}.
                    </p>
                    <p className="text-[13px] font-medium text-[#171412]">
                      {step.title}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/a-propos"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#171412] text-white text-[13px] font-medium hover:bg-[#5E1A29] transition-colors"
                >
                  <span>{t.home.doctorCta}</span>
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AUTHENTIC RESULTS GALLERY PREVIEW (Zero duplicate photo — clean architectural medical slot) */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="rounded-[28px] bg-[#171412] text-white border border-white/10 p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] text-[#C9A97E] font-medium">
              {t.home.resultsKicker}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.3vw,3rem)] leading-[1.1] text-white">
              {t.home.resultsHeading}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#C9BFB4]">
              {t.home.resultsDesc}
            </p>
            <div className="pt-2">
              <Link
                to="/resultats"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#171412] text-[13px] font-medium hover:bg-[#EDE6DD] transition-colors"
              >
                <span>{t.home.resultsCta}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-[#221D1A] p-7 md:p-9 space-y-6">
              <div className="flex items-center justify-between text-[12px] text-[#C9A97E]">
                <span>{t.results.beforeLabel}</span>
                <span>{t.results.afterLabel}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] rounded-xl border border-dashed border-white/25 bg-white/5 flex flex-col items-center justify-center p-4 text-center">
                  <span className="font-serif text-xl text-white/90">01</span>
                  <span className="text-[11px] text-[#A99E93] mt-1">
                    {lang === 'ar' ? 'صورة سريرية مرخصة' : lang === 'en' ? 'Authorized baseline photo' : 'Photo clinique autorisée'}
                  </span>
                </div>
                <div className="aspect-[4/3] rounded-xl border border-dashed border-[#C9A97E]/45 bg-[#5E1A29]/25 flex flex-col items-center justify-center p-4 text-center">
                  <span className="font-serif text-xl text-[#E6D5BE]">02</span>
                  <span className="text-[11px] text-[#D4CAC0] mt-1">
                    {lang === 'ar' ? 'متابعة بعد العلاج' : lang === 'en' ? 'Authorized follow-up' : 'Suivi post-traitement'}
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#A99E93] leading-relaxed text-center">
                {lang === 'ar'
                  ? 'مجهز بأداة مقارنة تفاعلية جاهزة لاستقبال الحالات الحقيقية بموافقة المرضى.'
                  : lang === 'en'
                  ? 'Interactive comparison slider ready for authentic cases supplied with patient consent.'
                  : 'Comparateur interactif prêt à accueillir les cas cliniques authentiques avec consentement écrit.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERBATIM PATIENT REVIEWS */}
      <section className="bg-white border-y border-[#DED5C9]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-[12px] text-[#5E1A29] font-medium">
                {t.home.reviewsKicker}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1] text-[#171412]">
                {t.home.reviewsHeading}
              </h2>
              <p className="text-[14px] text-[#5A524B]">{t.home.reviewsNote}</p>
            </div>
            <Link
              to="/avis"
              className="text-[14px] font-medium text-[#171412] hover:text-[#5E1A29] editorial-link whitespace-nowrap shrink-0"
            >
              {t.home.reviewsCta}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ReviewCard review={PATIENT_REVIEWS[0]} featured />
            <ReviewCard review={PATIENT_REVIEWS[1]} />
            <ReviewCard review={PATIENT_REVIEWS[2]} />
            <ReviewCard review={PATIENT_REVIEWS[3]} />
            <ReviewCard review={PATIENT_REVIEWS[4]} />
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="text-center space-y-3 mb-12">
          <p className="text-[12px] text-[#5E1A29] font-medium">
            {t.home.faqKicker}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.3vw,2.8rem)] leading-[1.1] text-[#171412]">
            {t.home.faqHeading}
          </h2>
        </div>

        <div className="divide-y divide-[#DED5C9] border-y border-[#DED5C9]">
          {FAQS.slice(0, 4).map((item) => {
            const expanded = openFaq === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-start cursor-pointer"
                >
                  <span className="font-serif text-xl md:text-2xl text-[#171412]">
                    {item.question[lang]}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#5E1A29] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <p className="pb-6 text-[14px] md:text-[15px] leading-relaxed text-[#5A524B] max-w-2xl">
                    {item.answer[lang]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/faq"
            className="text-[14px] font-medium text-[#5E1A29] hover:text-[#45121E] editorial-link"
          >
            {t.home.faqCta}
          </Link>
        </div>
      </section>

      {/* 9. LIVE EMBEDDED GOOGLE MAP & VERIFIED CONTACT STRIP */}
      <ClinicMapSection />
    </>
  );
}
