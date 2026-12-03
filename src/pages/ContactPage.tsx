import { useState } from 'react';
import { Check, Copy, Lock, Mail, MessageCircle } from 'lucide-react';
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
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="relative z-10">
      <section className="relative min-h-screen flex flex-col items-center justify-center px-[6%] md:px-[10%] pt-32 pb-16">
        <span className="font-tech text-xs tracking-[0.26em] uppercase text-[#f69f33] mb-5">
          {t(UI_COPY.nav.contact)}
        </span>

        <SplitHeading
          as="h1"
          immediate
          text={t(UI_COPY.home.contactHeading)}
          className="heading-a text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white text-center"
        />

        <div className="hairline-v h-12 my-8" />

        <p className="text-base text-[#ddd3c8] text-center max-w-xl leading-relaxed">
          {t(UI_COPY.home.contactSub)}
        </p>

        {/* Form card with solid/translucent backdrop keeping button clear of 3D lines */}
        <div className="relative z-20 w-full max-w-[680px] mt-10 rounded-3xl bg-[#0d0b0e]/92 backdrop-blur-md border border-white/15 p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
          <form onSubmit={handleSubmit} className="space-y-5 text-start">
            <div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t(UI_COPY.form.namePlaceholder)}
                className="w-full bg-[#18161d] border border-white/25 focus:border-[#f69f33] rounded-xl px-4 py-3.5 text-base text-white placeholder-[#b8afa2] outline-none transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t(UI_COPY.form.emailPlaceholder)}
                className="w-full bg-[#18161d] border border-white/25 focus:border-[#f69f33] rounded-xl px-4 py-3.5 text-base text-white placeholder-[#b8afa2] outline-none transition-colors"
              />
            </div>
            <div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t(UI_COPY.form.messagePlaceholder)}
                className="w-full bg-[#18161d] border border-white/25 focus:border-[#f69f33] rounded-xl px-4 py-3.5 text-base text-white placeholder-[#b8afa2] outline-none transition-colors resize-none"
              />
            </div>

            <div className="pt-4 flex justify-center">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm hover:brightness-110 transition-all shadow-[0_12px_35px_rgba(246,159,51,0.28)]"
              >
                <Mail size={16} />
                <span>{t(UI_COPY.actions.sendMessage)}</span>
              </button>
            </div>

            {submitted && (
              <p className="text-sm text-[#6aff6a] text-center mt-4">{t(UI_COPY.form.readyMessage)}</p>
            )}
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${DESIGNER_PROFILE.email}`}
              dir="ltr"
              className="inline-flex items-center gap-2 text-sm sm:text-base text-[#ffc369] hover:text-white transition-colors"
            >
              <Mail size={16} className="text-[#f69f33]" />
              <span>{DESIGNER_PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/20 text-xs sm:text-sm text-[#ddd3c8] hover:border-[#f69f33] transition-colors"
            >
              {copied ? <Check size={14} className="text-[#6aff6a]" /> : <Copy size={14} />}
              <span>{copied ? t(UI_COPY.actions.copied) : t(UI_COPY.actions.copyEmail)}</span>
            </button>
            <a
              href={`https://wa.me/${DESIGNER_PROFILE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#6aff6a]/40 text-xs sm:text-sm text-[#6aff6a] hover:border-[#6aff6a] hover:text-white transition-colors"
            >
              <MessageCircle size={15} />
              <span dir="ltr">{DESIGNER_PROFILE.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-[6%] md:px-[10%]">
        <div className="max-w-[680px] mx-auto">
          <div className="hairline-h w-full mb-12" />

          <div className="text-center">
            <span className="font-tech text-xs tracking-[0.22em] uppercase text-[#f69f33]">
              {t({ en: 'REQUEST ACCESS TO A PROJECT FILE', ar: 'اطلب معاينة ملف تصميم مشروع' })}
            </span>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {PROJECTS.map((proj) => (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => setRequestProject(proj)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#f69f33]/40 hover:border-[#f69f33] text-sm text-[#ffc369] hover:bg-[#f69f33]/10 transition-all duration-300"
                >
                  <Lock size={12} />
                  <span>{t(proj.name)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hairline-h w-full mt-12" />
        </div>
      </section>

      <RequestToViewModal project={requestProject} onClose={() => setRequestProject(null)} />
    </div>
  );
}
