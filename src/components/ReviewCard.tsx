import type { PatientReview } from '../data/reviews';
import { useLanguage } from '../context/LanguageContext';

interface ReviewCardProps {
  review: PatientReview;
  featured?: boolean;
}

export function ReviewCard({ review, featured = false }: ReviewCardProps) {
  const { lang } = useLanguage();

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl bg-white border border-[#E5DDD2] p-7 md:p-9 shadow-[0_8px_30px_rgba(23,20,18,0.03)] hover:shadow-[0_14px_40px_rgba(23,20,18,0.07)] transition-shadow duration-300 ${
        featured ? 'md:col-span-2 bg-[#FCF9F6]' : ''
      }`}
    >
      <div>
        <div className="flex items-center gap-2 text-[12px] text-[#6B625A] mb-5">
          <span className="text-[#5E1A29] font-medium">{review.topicTag[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{review.authorDisplay[lang]}</span>
        </div>

        <blockquote
          dir="ltr"
          className={`font-serif italic text-[#171412] leading-relaxed whitespace-pre-line ${
            featured ? 'text-xl md:text-[26px]' : 'text-lg md:text-[21px]'
          }`}
        >
          “{review.originalText}”
        </blockquote>
      </div>

      <footer className="mt-7 pt-4 border-t border-[#EFE8DF] text-[12px] text-[#6B625A]">
        {review.sourceLabel[lang]}
      </footer>
    </article>
  );
}
