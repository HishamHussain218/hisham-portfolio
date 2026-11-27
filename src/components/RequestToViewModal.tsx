import { useEffect, useState } from 'react';
import { Check, Copy, Lock, Mail, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, UI_COPY } from '../data/portfolioData';
import type { ProjectData } from '../types/portfolio';

interface RequestToViewModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export function RequestToViewModal({ project, onClose }: RequestToViewModalProps) {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setCopiedMsg(false);
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const projectName = t(project.name);
  const subject =
    lang === 'ar'
      ? `طلب معاينة ملف التصميم: ${projectName}`
      : `Request to View Design File: ${projectName}`;

  const bodyLines =
    lang === 'ar'
      ? [
          `مرحباً هشام،`,
          `أرغب في طلب معاينة ملف التصميم الكامل لمشروع: ${projectName}.`,
          name ? `الاسم: ${name}` : '',
          email ? `البريد الإلكتروني: ${email}` : '',
          note ? `ملاحظات / الشركة: ${note}` : '',
        ].filter(Boolean)
      : [
          `Hi Hisham,`,
          `I would like to request access to view the full design file for: ${projectName}.`,
          name ? `Name: ${name}` : '',
          email ? `Email: ${email}` : '',
          note ? `Company / Context: ${note}` : '',
        ].filter(Boolean);

  const formattedBody = bodyLines.join('\n');
  const mailtoHref = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${DESIGNER_PROFILE.email}\nSubject: ${subject}\n\n${formattedBody}`
      );
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#121014] border border-[#f69f33]/30 p-7 md:p-9 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 end-5 p-2 rounded-full text-[#8f8f8f] hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f69f33]/10 border border-[#f69f33]/30 text-[#f2af71] text-[11px] tracking-[0.14em] uppercase mb-4">
          <Lock size={12} className="text-[#f69f33]" />
          <span>{t(UI_COPY.requestModal.badge)}</span>
        </div>

        <h3 id="request-modal-title" className="heading-b text-3xl md:text-4xl text-white">
          {t(UI_COPY.requestModal.title)}
        </h3>
        <p className="text-sm text-[#f69f33] font-medium mt-1">{projectName}</p>
        <p className="text-sm text-[#c5bdad] leading-relaxed mt-3">
          {t(UI_COPY.requestModal.subtitle)}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t(UI_COPY.requestModal.yourName)}
              className="w-full bg-white/[0.03] border border-white/15 focus:border-[#f69f33] rounded-lg px-4 py-3 text-sm text-white placeholder-[#8f8f8f] outline-none transition-colors"
            />
          </div>
          <div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t(UI_COPY.requestModal.yourEmail)}
              className="w-full bg-white/[0.03] border border-white/15 focus:border-[#f69f33] rounded-lg px-4 py-3 text-sm text-white placeholder-[#8f8f8f] outline-none transition-colors"
            />
          </div>
          <div>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t(UI_COPY.requestModal.note)}
              className="w-full bg-white/[0.03] border border-white/15 focus:border-[#f69f33] rounded-lg px-4 py-3 text-sm text-white placeholder-[#8f8f8f] outline-none transition-colors resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm hover:brightness-110 transition-all"
            >
              <Mail size={15} />
              <span>{t(UI_COPY.requestModal.sendViaEmail)}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/15 hover:border-[#f69f33]/60 text-[#ddd3c8] hover:text-white text-sm transition-colors"
            >
              {copiedMsg ? <Check size={15} className="text-[#6aff6a]" /> : <Copy size={15} />}
              <span>{copiedMsg ? t(UI_COPY.actions.copied) : t(UI_COPY.requestModal.copyRequest)}</span>
            </button>
          </div>
        </form>

        {submitted && (
          <p className="mt-4 text-xs text-[#6aff6a] bg-[#6aff6a]/10 border border-[#6aff6a]/25 rounded-lg p-3 leading-relaxed">
            {t(UI_COPY.requestModal.sentHint)}
          </p>
        )}
      </div>
    </div>
  );
}
