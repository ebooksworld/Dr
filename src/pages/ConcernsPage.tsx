import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SKIN_CONCERNS } from '../data/concerns';
import { useLanguage } from '../context/LanguageContext';
import { EditorialImage } from '../components/EditorialImage';
import { SEOHead } from '../components/SEOHead';

export function ConcernsPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SEOHead
        title={t.home.concernsHeading}
        description={t.home.concernsBody}
      />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-3xl space-y-4 mb-16">
          <p className="text-[12px] text-[#6B2130] font-medium">
            {t.home.concernsKicker}
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#1E1B19]">
            {t.home.concernsHeading}
          </h1>
          <p className="text-[15px] md:text-[16px] leading-relaxed text-[#5E5650]">
            {t.home.concernsBody}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {SKIN_CONCERNS.map((concern) => (
            <article key={concern.id} className="flex flex-col space-y-4">
              <div className="aspect-[4/3] overflow-hidden border border-[#E3DBD2] bg-[#F1ECE6]">
                <EditorialImage
                  src={concern.image}
                  alt={concern.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-[12px] text-[#5E5650]">
                    {concern.imageNote[lang]}
                  </p>
                  <h2 className="font-serif text-2xl text-[#1E1B19]">
                    {concern.title[lang]}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#5E5650]">
                    {concern.summary[lang]}
                  </p>
                </div>
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/soins/${concern.treatmentSlug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6B2130] hover:underline"
                  >
                    <span>{concern.treatmentLabel[lang]}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
