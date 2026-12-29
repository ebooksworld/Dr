import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CLINIC_CONFIG, type Language } from '../config/clinic';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = [
    { to: '/a-propos', label: t.nav.about },
    { to: '/dermatologie', label: t.nav.treatments },
    { to: '/preoccupations', label: t.nav.concerns },
    { to: '/resultats', label: t.nav.results },
    { to: '/contact', label: t.nav.contact },
  ];

  const langChoices: Array<{ code: Language; label: string }> = [
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#F7F3EE]/92 backdrop-blur-lg border-[#DED5C9] shadow-[0_6px_24px_rgba(23,20,18,0.04)]'
          : 'bg-[#F7F3EE] border-[#DED5C9]/70'
      }`}
    >
      {/* Strict 3-zone top bar contract */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        <Link
          to="/"
          className="font-serif text-2xl md:text-[26px] tracking-tight text-[#171412] hover:text-[#5E1A29] transition-colors whitespace-nowrap shrink-0"
        >
          {CLINIC_CONFIG.wordmark}
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-[14px] text-[#5A524B]">
          {navItems.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.to === '/dermatologie' &&
                (location.pathname.startsWith('/soins/') ||
                  location.pathname === '/esthetique'));
            return (
              <Link
                key={item.to}
                to={item.to}
                data-active={active}
                className={`editorial-link whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#5E1A29] font-medium' : 'hover:text-[#171412]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/rendez-vous"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full text-[13px] font-medium tracking-wide bg-[#171412] text-white hover:bg-[#5E1A29] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.book}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#171412] hover:bg-[#EDE6DD] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DED5C9] bg-[#F7F3EE] px-6 py-6 space-y-5">
          <nav className="flex flex-col space-y-3 text-[16px]">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[#171412] hover:text-[#5E1A29] py-2 border-b border-[#DED5C9]/70"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/avis"
              className="text-[#171412] hover:text-[#5E1A29] py-2 border-b border-[#DED5C9]/70"
            >
              {t.nav.reviews}
            </Link>
          </nav>

          <div className="flex items-center gap-4 pt-1">
            {langChoices.map((choice) => (
              <button
                key={choice.code}
                type="button"
                onClick={() => setLang(choice.code)}
                className={`text-sm pb-1 border-b transition-colors ${
                  lang === choice.code
                    ? 'border-[#5E1A29] text-[#5E1A29] font-medium'
                    : 'border-transparent text-[#5A524B]'
                }`}
              >
                {choice.label}
              </button>
            ))}
          </div>

          <Link
            to="/rendez-vous"
            className="inline-flex w-full items-center justify-center px-5 py-3.5 rounded-full text-sm font-medium bg-[#5E1A29] text-white hover:bg-[#45121E] transition-colors"
          >
            {t.nav.book}
          </Link>
        </div>
      )}
    </header>
  );
}
