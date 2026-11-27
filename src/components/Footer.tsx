import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, UI_COPY } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback
    }
  };

  return (
    <footer className="relative z-10 bg-black/85 backdrop-blur-sm">
      <div className="hairline-h w-full" />
      <div className="max-w-[1440px] mx-auto px-[6%] md:px-[8%] py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <Link to="/" aria-label="Home">
            <BrandLogo size="sm" />
          </Link>

          <nav className="flex flex-wrap items-center gap-6 md:gap-9 text-[12px] tracking-[0.14em] uppercase text-[#c5bdad]">
            <Link to="/about" className="hover:text-[#f69f33] transition-colors">
              {t(UI_COPY.nav.about)}
            </Link>
            <Link to="/projects" className="hover:text-[#f69f33] transition-colors">
              {t(UI_COPY.nav.projects)}
            </Link>
            <Link to="/services" className="hover:text-[#f69f33] transition-colors">
              {t(UI_COPY.nav.services)}
            </Link>
            <Link to="/contact" className="hover:text-[#f69f33] transition-colors">
              {t(UI_COPY.nav.contact)}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${DESIGNER_PROFILE.email}`}
              className="inline-flex items-center gap-2 text-xs text-[#f2af71] hover:text-white transition-colors px-3 py-2 rounded-full border border-[#f69f33]/30 hover:border-[#f69f33]"
            >
              <Mail size={14} className="text-[#f69f33]" />
              <span dir="ltr">{DESIGNER_PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title={t(UI_COPY.actions.copyEmail)}
              className="p-2 rounded-full border border-white/10 text-[#c5bdad] hover:text-[#f69f33] hover:border-[#f69f33]/50 transition-colors"
            >
              {copied ? <Check size={14} className="text-[#6aff6a]" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#8f8f8f]">
          <p>
            © {DESIGNER_PROFILE.copyrightYear} {t(DESIGNER_PROFILE.name)} — {t(DESIGNER_PROFILE.title)}
          </p>
          <p className="text-[#676767]">
            {t({
              en: 'Arabic (RTL) & English Product Design',
              ar: 'تصميم المنتجات الرقمية بالعربية (RTL) والإنجليزية',
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
