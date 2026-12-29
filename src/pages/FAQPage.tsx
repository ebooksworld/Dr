import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQS } from '../data/faqs';
import { useLanguage } from '../context/LanguageContext';
import { SEOHead } from '../components/SEOHead';

export function FAQPage() {
  const { lang, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      <SEOHead title="FAQ" description={t.home.faqHeading} />

      <section className="max-w-4xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="space-y-4 mb-14">
          <p className="text-[12px] text-[#6B2130] font-medium">
            {t.home.faqKicker}
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#1E1B19]">
            {t.home.faqHeading}
          </h1>
        </div>

        <div className="divide-y divide-[#E3DBD2] border-y border-[#E3DBD2]">
          {FAQS.map((item) => {
            const expanded = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? null : item.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-start cursor-pointer"
                >
                  <span className="font-serif text-xl md:text-2xl text-[#1E1B19]">
                    {item.question[lang]}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6B2130] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <p className="pb-6 text-[15px] leading-relaxed text-[#5E5650] max-w-2xl">
                    {item.answer[lang]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/rendez-vous"
            className="inline-flex items-center justify-center px-7 py-3.5 text-[14px] font-medium bg-[#6B2130] text-white hover:bg-[#501723] transition-colors"
          >
            {t.nav.book}
          </Link>
        </div>
      </section>
    </>
  );
}
