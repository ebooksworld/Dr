import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TREATMENTS, type TreatmentCategory } from '../data/treatments';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { SEOHead } from '../components/SEOHead';

interface ServicesPageProps {
  mode: 'medical' | 'aesthetic';
}

export function ServicesPage({ mode }: ServicesPageProps) {
  const { lang, t } = useLanguage();

  const allowed: TreatmentCategory[] =
    mode === 'aesthetic' ? ['aesthetic'] : ['medical', 'laser', 'allergology', 'aesthetic'];

  const items =
    mode === 'aesthetic'
      ? TREATMENTS.filter((tr) => tr.category === 'aesthetic')
      : TREATMENTS.filter((tr) => allowed.includes(tr.category));

  const title =
    mode === 'aesthetic'
      ? {
          fr: 'Dermatologie Esthétique & Cosmétologie',
          ar: 'طب الجلد التجميلي',
          en: 'Aesthetic Dermatology & Cosmetology',
        }[lang]
      : {
          fr: 'Soins & Spécialités Dermatologiques',
          ar: 'العلاجات والتخصصات الجلدية',
          en: 'Dermatology Treatments & Specialties',
        }[lang];

  const subtitle =
    mode === 'aesthetic'
      ? {
          fr: 'Peelings médicaux (AHA, TCA, combiné), mésothérapie (Dermapen, pistolet injecteur), PRP visage et cheveux, toxine botulinique (rides et sudation) et acide hyaluronique.',
          ar: 'التقشير الطبي، الميزوثيرابي، البلازما للوجه والشعر، البوتوكس للتجاعيد والتعرق وحمض الهيالورونيك.',
          en: 'Medical peels, Dermapen & injector mesotherapy, face & hair PRP, botulinum toxin (lines & sweating), and hyaluronic acid fillers.',
        }[lang]
      : {
          fr: 'Ensemble des spécialités vérifiées du Cabinet Dr Ahlam Asriri : dermatologie générale, esthétique médicale, lasers dermatologiques et dermato-allergologie.',
          ar: 'جميع التخصصات الموثقة في عيادة الدكتورة أحلام عسريري: طب الجلد العام، التجميل الطبي، الليزر الطبي وحساسية الجلد.',
          en: 'All verified specialties offered at Dr Ahlam Asriri’s clinic across medical, laser, aesthetic, and allergy dermatology.',
        }[lang];

  return (
    <>
      <SEOHead title={title} description={subtitle} />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#E3DBD2] pb-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#1E1B19]">
              {title}
            </h1>
            <p className="text-[15px] md:text-[16px] leading-relaxed text-[#5E5650]">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4 text-[13px] shrink-0">
            <Link
              to="/dermatologie"
              className={`pb-1 border-b transition-colors whitespace-nowrap ${
                mode === 'medical'
                  ? 'border-[#6B2130] text-[#6B2130] font-medium'
                  : 'border-transparent text-[#5E5650] hover:text-[#1E1B19]'
              }`}
            >
              {t.home.allTreatments}
            </Link>
            <Link
              to="/esthetique"
              className={`pb-1 border-b transition-colors whitespace-nowrap ${
                mode === 'aesthetic'
                  ? 'border-[#6B2130] text-[#6B2130] font-medium'
                  : 'border-transparent text-[#5E5650] hover:text-[#1E1B19]'
              }`}
            >
              {lang === 'ar' ? 'التجميل الطبي' : lang === 'en' ? 'Aesthetic' : 'Esthétique'}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {items.map((item) => (
            <Link
              key={item.slug}
              to={`/soins/${item.slug}`}
              className="group bg-white border border-[#E3DBD2] overflow-hidden flex flex-col hover:border-[#6B2130]/50 transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#F1ECE6]">
                <EditorialImage
                  src={item.heroImage}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 md:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="text-[12px] text-[#5E5650] tabular-nums">
                    {item.index}. · {item.subtitle[lang]}
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl text-[#1E1B19] group-hover:text-[#6B2130] transition-colors">
                    {item.title[lang]}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#5E5650]">
                    {item.shortDesc[lang]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6B2130]">
                  <span>{t.home.viewTreatment}</span>
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
