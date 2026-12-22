import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, PROJECTS, UI_COPY } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { t, isRTL, toggleLanguage } = useLanguage();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navRows = [
    { num: '01', to: '/', label: t({ en: 'Home', ar: 'الرئيسية' }), sub: t({ en: 'Overview & 3D Showcase', ar: 'الواجهة الرئيسية' }) },
    { num: '02', to: '/projects', label: t(UI_COPY.nav.projects), sub: t({ en: '6 Selected Case Studies', ar: '٦ مشاريع مختارة' }), matchPrefix: '/projects' },
    { num: '03', to: '/about', label: t(UI_COPY.nav.about), sub: t({ en: 'Design Process & Story', ar: 'نبذة ومراحل التصميم' }) },
    { num: '04', to: '/services', label: t(UI_COPY.nav.services), sub: t({ en: 'UI/UX, Product & Testing', ar: 'تصميم التطبيقات واختبار المستخدمين' }) },
    { num: '05', to: '/contact', label: t(UI_COPY.nav.contact), sub: t({ en: 'Start a Conversation', ar: 'ابدأ مشروعك أو اطلب المعاينة' }) },
  ];

  const isActive = (to: string, prefix?: string) =>
    prefix ? pathname.startsWith(prefix) : pathname === to;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100000] h-[64px] bg-gradient-to-b from-[#02030a]/90 via-[#02030a]/55 to-transparent">
        <div className="h-full max-w-[1440px] mx-auto px-[5%] md:px-[6%] flex items-center justify-between">
          <Link to="/" onClick={() => setMenuOpen(false)} aria-label="Home">
            <BrandLogo size="sm" />
          </Link>

          <div className="flex items-center gap-4 sm:gap-7">
            <Link
              to="/contact"
              className="hidden sm:inline-block font-tech text-[12px] tracking-[0.18em] uppercase text-[#f4efe4]/75 hover:text-[#f69f33] transition-colors"
            >
              {t({ en: 'Discuss', ar: 'تواصل' })}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="font-tech text-[12px] tracking-[0.18em] uppercase text-[#f4efe4] hover:text-[#d2e9ff] transition-colors px-3 py-1 rounded-full border border-[#f4efe4]/20 hover:border-[#d2e9ff]/50 bg-[#02030a]/50"
            >
              {t({ en: 'Menu', ar: 'القائمة' })}
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle Language"
              className="font-tech text-[11px] tracking-[0.16em] uppercase text-[#f4efe4]/75 hover:text-[#f69f33] transition-colors"
            >
              <span className={isRTL ? 'text-[#f69f33]' : 'text-[#f4efe4]/45'}>AR</span>
              <span className="mx-1.5 text-[#f4efe4]/30">|</span>
              <span className={!isRTL ? 'text-[#f69f33]' : 'text-[#f4efe4]/45'}>EN</span>
            </button>
          </div>
        </div>
      </header>

      {/* Pellucid-style Full-Screen Index Menu */}
      <div
        className={`fixed inset-0 z-[100050] bg-[#02030a]/96 backdrop-blur-xl transition-all duration-350 flex flex-col justify-between px-[6%] md:px-[8%] py-6 overflow-y-auto ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Top Row */}
        <div className="max-w-[1320px] w-full mx-auto flex items-center justify-between pb-4 border-b border-[#f4efe4]/10">
          <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#d2e9ff]/75">
            {t({ en: 'SITE SECTIONS', ar: 'أقسام الموقع' })}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2 font-tech text-[11px] tracking-[0.2em] uppercase text-[#f4efe4] px-4 py-1.5 rounded-full border border-[#f4efe4]/25 hover:border-[#f69f33] transition-colors"
          >
            <span>{t({ en: 'CLOSE', ar: 'إغلاق' })}</span>
            <X size={14} />
          </button>
        </div>

        {/* Hairline-divided numbered navigation rows */}
        <nav className="max-w-[1320px] w-full mx-auto my-6 divide-y divide-[#f4efe4]/10 border-y border-[#f4efe4]/10">
          {navRows.map((row) => {
            const active = isActive(row.to, row.matchPrefix);
            return (
              <Link
                key={row.to}
                to={row.to}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between py-4 sm:py-5 transition-colors hover:bg-white/[0.02] px-2"
              >
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span className="font-tech text-xs tracking-[0.2em] text-[#f69f33] tabular-nums">
                    {row.num}
                  </span>
                  <span
                    className={`text-2xl sm:text-4xl md:text-[42px] font-light tracking-[-0.02em] transition-colors ${
                      active ? 'text-[#f69f33]' : 'text-[#f4efe4] group-hover:text-[#d2e9ff]'
                    }`}
                  >
                    {row.label}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden md:inline text-xs text-[#8f8f8f] group-hover:text-[#c5bdad] transition-colors">
                    {row.sub}
                  </span>
                  {isRTL ? (
                    <ArrowLeft size={18} className="text-[#f4efe4]/40 group-hover:text-[#f69f33] transition-colors" />
                  ) : (
                    <ArrowRight size={18} className="text-[#f4efe4]/40 group-hover:text-[#f69f33] transition-colors" />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Quick Project Links + Bottom CTA */}
        <div className="max-w-[1320px] w-full mx-auto space-y-6 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-tech text-[11px] tracking-[0.2em] uppercase text-[#8f8f8f] me-2">
              {t({ en: 'Works:', ar: 'المشاريع:' })}
            </span>
            {PROJECTS.map((proj) => (
              <Link
                key={proj.slug}
                to={`/projects/${proj.slug}`}
                onClick={() => setMenuOpen(false)}
                className="text-xs px-3 py-1 rounded-full border border-[#f4efe4]/15 text-[#c5bdad] hover:text-[#f4efe4] hover:border-[#f69f33]/60 transition-colors"
              >
                {t(proj.name)}
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#f4efe4]/10">
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="pellucid-pill-solid inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full font-tech text-xs tracking-[0.18em] uppercase font-semibold"
            >
              <span>{t({ en: 'DISCUSS A PROJECT', ar: 'ناقش مشروعك' })}</span>
              {isRTL ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </Link>

            <div className="flex flex-wrap items-center gap-5 text-xs text-[#c5bdad]">
              <a href={`mailto:${DESIGNER_PROFILE.email}`} className="hover:text-[#f69f33] transition-colors" dir="ltr">
                {DESIGNER_PROFILE.email}
              </a>
              <a
                href={`https://wa.me/${DESIGNER_PROFILE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#6aff6a] hover:text-white transition-colors"
              >
                <MessageCircle size={14} />
                <span>{t({ en: 'WhatsApp', ar: 'واتساب' })}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
