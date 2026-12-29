import { Link } from 'react-router-dom';
import { CLINIC_CONFIG, type Language } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { lang, setLang, t } = useLanguage();

  const langChoices: Array<{ code: Language; label: string }> = [
    { code: 'fr', label: 'Français' },
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
  ];

  return (
    <footer className="bg-[#1E1B19] text-[#FAF8F5] border-t border-[#2E2925]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              className="font-serif text-3xl tracking-tight text-white block"
            >
              {CLINIC_CONFIG.wordmark}
            </Link>
            <p className="text-[14px] leading-relaxed text-[#CFC6BC] max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-4 pt-2">
              {langChoices.map((choice) => (
                <button
                  key={choice.code}
                  type="button"
                  onClick={() => setLang(choice.code)}
                  className={`text-xs pb-1 border-b transition-colors cursor-pointer ${
                    lang === choice.code
                      ? 'border-[#B39368] text-white'
                      : 'border-transparent text-[#A99E93] hover:text-white'
                  }`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-medium text-[#B39368]">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#CFC6BC]">
              <li><Link to="/a-propos" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/preoccupations" className="hover:text-white transition-colors">{t.nav.concerns}</Link></li>
              <li><Link to="/resultats" className="hover:text-white transition-colors">{t.nav.results}</Link></li>
              <li><Link to="/avis" className="hover:text-white transition-colors">{t.nav.reviews}</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-medium text-[#B39368]">
              {t.footer.careTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#CFC6BC]">
              <li><Link to="/dermatologie" className="hover:text-white transition-colors">Dermatologie</Link></li>
              <li><Link to="/esthetique" className="hover:text-white transition-colors">Esthétique</Link></li>
              <li><Link to="/soins/lasers-medicaux" className="hover:text-white transition-colors">Lasers Médicaux</Link></li>
              <li><Link to="/soins/dermato-allergologie" className="hover:text-white transition-colors">Allergologie</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-medium text-[#B39368]">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2.5 text-[14px] text-[#CFC6BC]">
              <p className="leading-relaxed">{CLINIC_CONFIG.address[lang]}</p>
              <p className="tabular-nums">
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="text-white hover:text-[#B39368] transition-colors"
                >
                  {CLINIC_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={CLINIC_CONFIG.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {CLINIC_CONFIG.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#A99E93]">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/confidentialite" className="hover:text-white transition-colors">
              {t.footer.legalPrivacy}
            </Link>
            <Link to="/mentions-legales" className="hover:text-white transition-colors">
              {t.footer.legalNotice}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
