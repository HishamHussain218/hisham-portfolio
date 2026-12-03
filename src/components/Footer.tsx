import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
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

          <nav className="flex flex-wrap items-center gap-6 md:gap-9 text-sm tracking-[0.12em] uppercase text-[#ddd3c8]">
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

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${DESIGNER_PROFILE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#6aff6a] hover:text-white transition-colors px-4 py-2 rounded-full border border-[#6aff6a]/35 hover:border-[#6aff6a]"
            >
              <MessageCircle size={15} />
              <span>{t({ en: 'WhatsApp', ar: 'واتساب' })}</span>
            </a>
            <a
              href={`mailto:${DESIGNER_PROFILE.email}`}
              className="inline-flex items-center gap-2 text-sm text-[#ffc369] hover:text-white transition-colors px-4 py-2 rounded-full border border-[#f69f33]/40 hover:border-[#f69f33]"
            >
              <Mail size={15} className="text-[#f69f33]" />
              <span dir="ltr">{DESIGNER_PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title={t(UI_COPY.actions.copyEmail)}
              className="p-2.5 rounded-full border border-white/20 text-[#ddd3c8] hover:text-[#f69f33] hover:border-[#f69f33]/60 transition-colors"
            >
              {copied ? <Check size={15} className="text-[#6aff6a]" /> : <Copy size={15} />}
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#c5bdad]">
          <p>
            © {DESIGNER_PROFILE.copyrightYear} {t(DESIGNER_PROFILE.name)} — {t(DESIGNER_PROFILE.title)}
          </p>
          <p className="text-[#b0a58f]">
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
