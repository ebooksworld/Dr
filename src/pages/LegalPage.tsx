import { CLINIC_CONFIG } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';
import { SEOHead } from '../components/SEOHead';

interface LegalPageProps {
  kind: 'privacy' | 'legal';
}

export function LegalPage({ kind }: LegalPageProps) {
  const { lang } = useLanguage();

  const title =
    kind === 'privacy'
      ? {
          fr: 'Politique de confidentialité',
          ar: 'سياسة الخصوصية',
          en: 'Privacy Policy',
        }[lang]
      : {
          fr: 'Mentions légales',
          ar: 'إشعار قانوني',
          en: 'Legal Notice',
        }[lang];

  return (
    <>
      <SEOHead title={title} description={CLINIC_CONFIG.clinicName[lang]} />

      <article className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-24 space-y-8">
        <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] text-[#1E1B19]">
          {title}
        </h1>

        {kind === 'privacy' ? (
          <div className="space-y-5 text-[15px] leading-[1.8] text-[#4A433E]">
            <p>
              Les informations saisies dans le formulaire de demande de rendez-vous sont uniquement utilisées pour faciliter la prise de contact et la confirmation de votre créneau avec le {CLINIC_CONFIG.clinicName.fr}.
            </p>
            <p>
              Ne transmettez jamais de données médicales sensibles urgentes ni de résultats d’analyses confidentiels via l’assistant virtuel. L’assistant est un outil automatisé d’information générale connecté à des sources éducatives open-source (Wikipédia) et ne remplace pas un examen clinique.
            </p>
            <p>
              Pour toute demande relative à vos données ou à un rendez-vous, contactez le cabinet par téléphone au{' '}
              <span className="tabular-nums font-medium">{CLINIC_CONFIG.phoneDisplay}</span>{' '}
              ou par email à {CLINIC_CONFIG.email}.
            </p>
          </div>
        ) : (
          <div className="space-y-5 text-[15px] leading-[1.8] text-[#4A433E]">
            <p>
              <strong>Praticien :</strong> {CLINIC_CONFIG.doctorName} —{' '}
              {CLINIC_CONFIG.title[lang]}
            </p>
            <p>
              <strong>Adresse :</strong> {CLINIC_CONFIG.address[lang]}
            </p>
            <p>
              <strong>Téléphone :</strong>{' '}
              <span className="tabular-nums">{CLINIC_CONFIG.phoneDisplay}</span>
            </p>
            <p>
              <strong>Email :</strong> {CLINIC_CONFIG.email}
            </p>
            <p>
              <strong>Avertissement médical :</strong> Le contenu de ce site a une vocation exclusivement informative. Aucun résultat esthétique ou thérapeutique n’est garanti. Les photographies éditoriales d’illustration ne constituent pas des cas cliniques de patients.
            </p>
          </div>
        )}
      </article>
    </>
  );
}
