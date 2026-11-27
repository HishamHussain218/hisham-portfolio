import { useState } from 'react';
import { Check, Copy, Lock, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, PROJECTS, UI_COPY } from '../data/portfolioData';
import type { ProjectData } from '../types/portfolio';
import { RequestToViewModal } from '../components/RequestToViewModal';
import { SplitHeading } from '../components/SplitHeading';

export function ContactPage() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [requestProject, setRequestProject] = useState<ProjectData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = `Portfolio Contact: ${name || 'New Inquiry'}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  return (
    <div className="relative z-10">
      {/* ═══ HERO: Full-screen centered (Midwam contact page) ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-[6%] md:px-[10%] pt-28">

        <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#f69f33] mb-6">
          {t(UI_COPY.nav.contact)}
        </span>

        <SplitHeading
          as="h1"
          immediate
          text={t(UI_COPY.home.contactHeading)}
          className="heading-a text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white text-center"
        />

        <div className="hairline-v h-14 my-10" />

        <p className="text-base text-[#c5bdad] text-center max-w-xl leading-relaxed">
          {t(UI_COPY.home.contactSub)}
        </p>

        {/* ═══ FORM (Midwam transparent underline-only form, centered, max-width 680px) ═══ */}
        <form onSubmit={handleSubmit} className="w-full max-w-[680px] mt-14 space-y-0 text-start">
          <div className="border-b border-white/15 py-5 transition-colors focus-within:border-[#f69f33]">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t(UI_COPY.form.namePlaceholder)}
              className="w-full bg-transparent text-white text-base placeholder-[#676767] outline-none"
            />
          </div>
          <div className="border-b border-white/15 py-5 transition-colors focus-within:border-[#f69f33]">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t(UI_COPY.form.emailPlaceholder)}
              className="w-full bg-transparent text-white text-base placeholder-[#676767] outline-none"
            />
          </div>
          <div className="border-b border-white/15 py-5 transition-colors focus-within:border-[#f69f33]">
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t(UI_COPY.form.messagePlaceholder)}
              className="w-full bg-transparent text-white text-base placeholder-[#676767] outline-none resize-none"
            />
          </div>

          <div className="pt-10 flex justify-center">
            <button
              type="submit"
              className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm hover:brightness-110 transition-all"
            >
              <Mail size={16} />
              <span>{t(UI_COPY.actions.sendMessage)}</span>
            </button>
          </div>

          {submitted && (
            <p className="text-xs text-[#6aff6a] text-center mt-4">{t(UI_COPY.form.readyMessage)}</p>
          )}
        </form>

        {/* Direct email + copy */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${DESIGNER_PROFILE.email}`}
            dir="ltr"
            className="inline-flex items-center gap-2 text-sm text-[#f2af71] hover:text-white transition-colors"
          >
            <Mail size={15} className="text-[#f69f33]" />
            <span>{DESIGNER_PROFILE.email}</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-[#c5bdad] hover:border-[#f69f33] transition-colors"
          >
            {copied ? <Check size={13} className="text-[#6aff6a]" /> : <Copy size={13} />}
            <span>{copied ? t(UI_COPY.actions.copied) : t(UI_COPY.actions.copyEmail)}</span>
          </button>
        </div>
      </section>

      {/* ═══ REQUEST ACCESS TO SPECIFIC PROJECTS ═══ */}
      <section className="py-20 px-[6%] md:px-[10%]">
        <div className="max-w-[680px] mx-auto">
          <div className="hairline-h w-full mb-14" />

          <div className="text-center">
            <span className="font-tech text-[11px] tracking-[0.24em] uppercase text-[#f69f33]">
              {t({ en: 'REQUEST ACCESS TO A PROJECT FILE', ar: 'اطلب معاينة ملف تصميم مشروع' })}
            </span>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {PROJECTS.map((proj) => (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => setRequestProject(proj)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#f69f33]/30 hover:border-[#f69f33] text-xs text-[#f2af71] hover:bg-[#f69f33]/10 transition-all duration-300"
                >
                  <Lock size={11} />
                  <span>{t(proj.name)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hairline-h w-full mt-14" />
        </div>
      </section>

      <RequestToViewModal project={requestProject} onClose={() => setRequestProject(null)} />
    </div>
  );
}
