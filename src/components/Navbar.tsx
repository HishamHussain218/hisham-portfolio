import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { t, toggleLanguage } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/about', label: t(UI_COPY.nav.about) },
    { to: '/projects', label: t(UI_COPY.nav.projects), matchPrefix: '/projects' },
    { to: '/services', label: t(UI_COPY.nav.services) },
    { to: '/contact', label: t(UI_COPY.nav.contact) },
  ];

  const isActive = (to: string, prefix?: string) =>
    prefix ? pathname.startsWith(prefix) : pathname === to;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100000] h-[82px] bg-[#111111]/65 backdrop-blur-md border-b border-white/[0.06] transition-colors">
        <div className="h-full max-w-[1440px] mx-auto px-[6%] md:px-[8%] flex items-center justify-between">
          <Link to="/" onClick={() => setMobileOpen(false)} aria-label="Home">
            <BrandLogo size="md" />
          </Link>

          <div className="flex items-center gap-6 md:gap-10">
            <nav className="hidden md:flex items-center gap-9" aria-label="Main navigation">
              {navLinks.map((item) => {
                const active = isActive(item.to, item.matchPrefix);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative py-2 text-[13px] tracking-[0.12em] uppercase transition-colors duration-300 ${
                      active ? 'text-white' : 'text-[#c5bdad] hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#f69f33] transition-transform duration-300 origin-center ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={toggleLanguage}
              className="text-[13px] tracking-[0.08em] text-[#f2af71] hover:text-white transition-colors px-3 py-1.5 rounded-full border border-[#f69f33]/30 hover:border-[#f69f33]/80"
            >
              {t(UI_COPY.nav.switchLang)}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 text-[#ddd3c8] hover:text-[#f69f33] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-[99999] bg-[#0d0b0e]/95 backdrop-blur-xl md:hidden flex flex-col justify-center px-[10%] transition-all duration-400 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-7">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="heading-b text-4xl text-white hover:text-[#f69f33] transition-colors"
          >
            {t({ en: 'Home', ar: 'الرئيسية' })}
          </Link>
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`heading-b text-4xl transition-colors ${
                isActive(item.to, item.matchPrefix)
                  ? 'text-[#f69f33]'
                  : 'text-[#ddd3c8] hover:text-[#f69f33]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
