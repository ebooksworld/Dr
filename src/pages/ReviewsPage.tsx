import { Link } from 'react-router-dom';
import { PATIENT_REVIEWS } from '../data/reviews';
import { useLanguage } from '../context/LanguageContext';
import { ReviewCard } from '../components/ReviewCard';
import { SEOHead } from '../components/SEOHead';

export function ReviewsPage() {
  const { t } = useLanguage();

  return (
    <>
      <SEOHead
        title={t.home.reviewsKicker}
        description={t.home.reviewsNote}
      />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="text-[12px] text-[#6B2130] font-medium">
            {t.home.reviewsKicker}
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.08] text-[#1E1B19]">
            {t.home.reviewsHeading}
          </h1>
          <p className="text-[15px] text-[#5E5650] leading-relaxed">
            {t.home.reviewsNote}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ReviewCard review={PATIENT_REVIEWS[0]} featured />
          <ReviewCard review={PATIENT_REVIEWS[1]} />
          <ReviewCard review={PATIENT_REVIEWS[2]} />
          <ReviewCard review={PATIENT_REVIEWS[3]} />
          <ReviewCard review={PATIENT_REVIEWS[4]} />
        </div>

        <div className="mt-16 pt-10 border-t border-[#E3DBD2] flex justify-center">
          <Link
            to="/rendez-vous"
            className="inline-flex items-center justify-center px-7 py-3.5 text-[14px] font-medium bg-[#6B2130] text-white hover:bg-[#501723] transition-colors"
          >
            {t.hero.ctaPrimary}
          </Link>
        </div>
      </section>
    </>
  );
}
