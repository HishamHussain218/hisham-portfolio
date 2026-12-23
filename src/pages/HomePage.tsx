import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Layers, Mail, MessageCircle, Smartphone, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, SERVICES, UI_COPY } from '../data/portfolioData';
import { ProjectsCarousel3D } from '../components/ProjectsCarousel3D';
import { SplitHeading } from '../components/SplitHeading';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Smartphone, Layers, Users];

const BUILD_STAGES = [
  {
    num: '01',
    title: { en: 'Idea & UX Flows', ar: 'الفكرة وتدفق المستخدم' },
    desc: {
      en: 'Structuring user journeys, information architecture, and edge cases from the first brief.',
      ar: 'تنظيم رحلة المستخدم وهيكلة المعلومات من البداية.',
    },
  },
  {
    num: '02',
    title: { en: 'Bilingual UI (RTL / LTR)', ar: 'واجهات عربية وإنجليزية' },
    desc: {
      en: 'Designing cohesive mobile and web interfaces natively tailored for Arabic RTL and English.',
      ar: 'تصميم واجهات موبايل وويب متكاملة بالعربية (RTL) والإنجليزية.',
    },
  },
  {
    num: '03',
    title: { en: 'Interactive Prototypes', ar: 'نماذج تفاعلية واقعية' },
    desc: {
      en: 'High-fidelity clickable flows that feel like the real shipped product before development.',
      ar: 'بروتوتايب تفاعلي يحاكي التطبيق الحقيقي قبل البرمجة.',
    },
  },
  {
    num: '04',
    title: { en: 'User Testing & Polish', ar: 'اختبار المستخدمين والتحسين' },
    desc: {
      en: 'Validating flows with real users and refining every screen based on actual feedback.',
      ar: 'اختبار التصميم مع مستخدمين حقيقيين وتحسين كل تفصيلة.',
    },
  },
];

export function HomePage() {
  const { t, isRTL } = useLanguage();
  const sectionsRef = useRef<HTMLDivElement>(null);

  const scrollToWorks = () => {
    document.getElementById('works-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!sectionsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          }
        );
      });
    }, sectionsRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionsRef} className="relative z-10">
      {/* ═══ 1. PELLUCID-STYLE HERO (100svh, instant entry, top-aligned editorial + bottom dual wide pills) ═══ */}
      <section className="relative min-h-[100svh] flex flex-col justify-between px-[5%] md:px-[6%] pt-24 sm:pt-28 pb-7 sm:pb-9 overflow-hidden">
        {/* Subtle scrim behind text area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 48% at 24% 28%, rgba(2,3,10,0.72) 0%, rgba(2,3,10,0.28) 60%, rgba(2,3,10,0) 100%)',
          }}
        />

        {/* Top Editorial Copy Block */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto">
          <div className="max-w-2xl text-start">
            <h1 className="hero-stagger text-[2.4rem] sm:text-[3.75rem] md:text-[4.6rem] font-light tracking-[-0.025em] leading-[1.04] text-[#f4efe4]">
              {t(UI_COPY.home.heroTitle)}
            </h1>

            <h2 className="hero-stagger font-tech text-xs sm:text-sm tracking-[0.22em] uppercase text-[#d2e9ff]/90 mt-4">
              {t(UI_COPY.home.heroSub)}
            </h2>

            <p className="hero-stagger text-sm sm:text-[15px] text-[#f4efe4]/72 mt-3.5 max-w-md leading-relaxed font-light">
              {t(UI_COPY.home.reelStatement)}
            </p>
          </div>
        </div>

        {/* Bottom-Pinned Dual Wide Pellucid Pills */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={scrollToWorks}
              className="hero-stagger pellucid-pill-solid h-[48px] sm:h-[52px] rounded-full px-7 flex items-center justify-center gap-2.5 font-tech text-xs sm:text-[13px] tracking-[0.22em] uppercase font-semibold"
            >
              <span>{t({ en: 'VIEW WORK', ar: 'استعراض الأعمال' })}</span>
              {isRTL ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
            </button>

            <Link
              to="/contact"
              className="hero-stagger pellucid-pill-outline h-[48px] sm:h-[52px] rounded-full px-7 flex items-center justify-center gap-2.5 font-tech text-xs sm:text-[13px] tracking-[0.22em] uppercase font-medium"
            >
              <span>{t({ en: 'DISCUSS A PROJECT', ar: 'ناقش مشروعك' })}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 2. SELECTED WORKS — GOLD TIMELINE STEPPER + 3D CURVED CAROUSEL ═══ */}
      <section id="works-section" className="relative py-16 sm:py-24 scroll-mt-16 overflow-hidden">
        <div className="text-center mb-6 px-[6%] gsap-reveal">
          <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#d2e9ff]/75 block mb-2">
            {t(UI_COPY.home.featuredHeading)}
          </span>
          <SplitHeading
            as="h2"
            text={t(UI_COPY.nav.projects)}
            className="heading-a text-5xl sm:text-6xl md:text-7xl text-[#f4efe4]"
          />
        </div>
        <ProjectsCarousel3D headingAs="h2" />
      </section>

      {/* ═══ 3. HOW I BUILD — 4 ARCHITECTURAL WIREFRAME STAGES ═══ */}
      <section className="relative py-24 px-[5%] md:px-[6%] overflow-hidden">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 gsap-reveal">
            <div>
              <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#f69f33] block mb-2">
                {t({ en: 'PROCESS', ar: 'منهجية العمل' })}
              </span>
              <h2 className="text-3xl sm:text-5xl font-light tracking-[-0.02em] text-[#f4efe4]">
                {t({ en: 'How I build products', ar: 'كيف أصمم المنتجات الرقمية' })}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#c5bdad] max-w-md font-light">
              {t({
                en: 'Four structured stages from the initial brief to user-tested final interfaces.',
                ar: 'أربع مراحل واضحة من الفكرة الأولية حتى التصميم النهائي المختبر.',
              })}
            </p>
          </div>

          {/* 4 Holographic / Architectural Pillars on Gold Ledge */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-8 border-b border-[#f69f33]/35">
            {BUILD_STAGES.map((stage) => (
              <div
                key={stage.num}
                className="group relative rounded-2xl border border-[#d2e9ff]/15 bg-gradient-to-b from-[#0c1330]/45 to-[#02030a]/85 p-7 min-h-[230px] flex flex-col justify-between hover:border-[#f69f33]/55 transition-colors duration-300 gsap-reveal"
              >
                <div className="flex items-center justify-between">
                  <span className="font-tech text-xs tracking-[0.22em] text-[#d2e9ff]/80">
                    {stage.num}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#f69f33]/70 group-hover:bg-[#ffc369] group-hover:shadow-[0_0_10px_#f69f33] transition-all" />
                </div>

                <div className="mt-8">
                  <h3 className="text-lg sm:text-xl font-medium text-[#f4efe4] group-hover:text-[#ffc369] transition-colors">
                    {t(stage.title)}
                  </h3>
                  <p className="text-sm text-[#c5bdad]/90 mt-2.5 leading-relaxed font-light">
                    {t(stage.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dashed-border Pellucid Pill CTA with glowing orb */}
          <div className="mt-8 flex justify-end gsap-reveal">
            <Link
              to="/about"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-dashed border-[#f4efe4]/30 hover:border-[#f69f33] text-[#f4efe4] font-tech text-xs tracking-[0.2em] uppercase transition-colors"
            >
              <span>{t({ en: 'SEE HOW I BUILD', ar: 'تعرف على مسيرتي وأسلوبي' })}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffc369] shadow-[0_0_10px_#f69f33]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 4. SERVICES / CAPABILITIES ═══ */}
      <section className="relative py-24 px-[5%] md:px-[6%]">
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center mb-14 gsap-reveal">
            <SplitHeading
              as="h2"
              text={t(UI_COPY.home.servicesHeading)}
              className="heading-a text-5xl sm:text-6xl md:text-7xl text-[#f4efe4]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {SERVICES.map((service, idx) => {
              const IconComponent = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Link
                  key={service.id}
                  to="/services"
                  className="group relative rounded-2xl border border-[#f4efe4]/12 bg-[#060918]/80 p-8 flex flex-col justify-between min-h-[260px] hover:border-[#f69f33]/60 transition-all duration-400 gsap-reveal"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl border border-[#d2e9ff]/25 bg-[#0c1330]/60 flex items-center justify-center text-[#d2e9ff] group-hover:text-[#ffc369] group-hover:border-[#f69f33]/50 transition-colors">
                      <IconComponent size={22} strokeWidth={1.5} />
                    </div>
                    <span className="font-tech text-sm tracking-[0.2em] text-[#8f8f8f]">
                      {service.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="heading-b text-2xl sm:text-3xl text-[#f4efe4] group-hover:text-[#ffc369] transition-colors">
                      {t(service.title)}
                    </h3>
                    <p className="text-sm sm:text-base text-[#c5bdad] leading-relaxed mt-3 font-light">
                      {t(service.description)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 5. CONTACT FORM CTA ═══ */}
      <section className="relative py-28 px-[5%] md:px-[6%]">
        <div className="relative z-20 max-w-[700px] mx-auto rounded-3xl bg-[#050712]/95 border border-[#f4efe4]/15 p-7 sm:p-12 text-center shadow-[0_30px_90px_rgba(0,0,0,0.85)] gsap-reveal">
          <SplitHeading
            as="h2"
            text={t(UI_COPY.home.contactHeading)}
            className="heading-a text-4xl sm:text-5xl md:text-6xl text-[#f4efe4]"
          />
          <p className="text-sm sm:text-base text-[#c5bdad] mt-4 font-light">{t(UI_COPY.home.contactSub)}</p>

          <ContactFormInline />
        </div>
      </section>
    </div>
  );
}

function ContactFormInline() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-5 text-start">
      <div>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t(UI_COPY.form.namePlaceholder)}
          className="w-full bg-[#0b1024] border border-[#f4efe4]/20 focus:border-[#f69f33] rounded-xl px-4 py-3.5 text-base text-[#f4efe4] placeholder-[#98a2b8] outline-none transition-colors"
        />
      </div>
      <div>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t(UI_COPY.form.emailPlaceholder)}
          className="w-full bg-[#0b1024] border border-[#f4efe4]/20 focus:border-[#f69f33] rounded-xl px-4 py-3.5 text-base text-[#f4efe4] placeholder-[#98a2b8] outline-none transition-colors"
        />
      </div>
      <div>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t(UI_COPY.form.messagePlaceholder)}
          className="w-full bg-[#0b1024] border border-[#f4efe4]/20 focus:border-[#f69f33] rounded-xl px-4 py-3.5 text-base text-[#f4efe4] placeholder-[#98a2b8] outline-none transition-colors resize-none"
        />
      </div>

      <div className="pt-4 flex flex-col items-center gap-3.5">
        <button
          type="submit"
          className="pellucid-pill-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-full font-tech text-xs sm:text-sm tracking-[0.18em] uppercase font-semibold"
        >
          <Mail size={16} />
          <span>{t(UI_COPY.actions.sendMessage)}</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={`mailto:${DESIGNER_PROFILE.email}`}
            dir="ltr"
            className="text-sm text-[#f2af71] hover:text-white underline underline-offset-4 transition-colors"
          >
            {DESIGNER_PROFILE.email}
          </a>
          <a
            href={`https://wa.me/${DESIGNER_PROFILE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-[#6aff6a] hover:text-white transition-colors"
          >
            <MessageCircle size={15} />
            <span>{t({ en: 'WhatsApp', ar: 'واتساب' })}</span>
          </a>
        </div>
      </div>

      {submitted && (
        <p className="text-sm text-[#6aff6a] text-center mt-2">{t(UI_COPY.form.readyMessage)}</p>
      )}
    </form>
  );
}
