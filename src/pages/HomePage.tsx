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

export function HomePage() {
  const { t, isRTL } = useLanguage();
  const sectionsRef = useRef<HTMLDivElement>(null);

  const scrollToReel = () => {
    document.getElementById('reel-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!sectionsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 22 },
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
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        );
      });
    }, sectionsRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionsRef} className="relative z-10">
      {/* ═══ 1. HERO SECTION (100svh) — Editorial hierarchy with soft radial scrim ═══ */}
      <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-[6%] md:px-[10%] pt-24 pb-28 text-center overflow-hidden">
        {/* Soft radial scrim behind text so 3D geometry frames the name without cutting through letters */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 50% at 50% 48%, rgba(13,11,14,0.74) 0%, rgba(13,11,14,0.36) 58%, rgba(13,11,14,0) 100%)',
          }}
        />

        <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto">
          {/* Availability Pill */}
          <div className="hero-stagger glass-pill inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f69f33] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f69f33]" />
            </span>
            <span className="font-tech text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#ddd3c8]">
              {t(UI_COPY.home.heroBadge)}
            </span>
          </div>

          <SplitHeading
            as="h1"
            immediate
            text={t(UI_COPY.home.heroTitle)}
            className="heading-a text-[3rem] sm:text-[5rem] md:text-[6.8rem] lg:text-[8.2rem] text-white max-w-5xl drop-shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
          />

          <h2 className="hero-stagger subtitle-tech text-sm sm:text-base md:text-lg mt-5 max-w-2xl leading-relaxed text-[#f2af71]">
            {t(UI_COPY.home.heroSub)}
          </h2>

          <p className="hero-stagger text-sm sm:text-[15px] text-[#c5bdad]/90 mt-3.5 max-w-xl leading-relaxed font-light">
            {t(UI_COPY.home.heroTagline)}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="hero-stagger flex flex-wrap items-center justify-center gap-3.5 mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 h-[44px] sm:h-[46px] px-7 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-xs sm:text-sm tracking-[0.04em] hover:brightness-110 transition-all shadow-[0_8px_28px_rgba(246,159,51,0.28)]"
            >
              <span>{t(UI_COPY.home.heroPrimaryCta)}</span>
              {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>

            <Link
              to="/contact"
              className="glass-pill inline-flex items-center gap-2 h-[44px] sm:h-[46px] px-7 rounded-full text-xs sm:text-sm font-medium text-[#ddd3c8] hover:text-white"
            >
              <Mail size={15} className="text-[#f69f33]" />
              <span>{t(UI_COPY.home.heroSecondaryCta)}</span>
            </Link>
          </div>
        </div>

        {/* Bottom Editorial Anchor Bar */}
        <div className="absolute bottom-6 left-0 right-0 px-[6%] md:px-[10%] flex items-end justify-center md:justify-between pointer-events-none z-10">
          <span className="hidden md:block font-tech text-[11px] tracking-[0.2em] uppercase text-[#8f8f8f]">
            {t(UI_COPY.home.heroMetaLeft)}
          </span>

          <button
            type="button"
            onClick={scrollToReel}
            className="pointer-events-auto flex flex-col items-center gap-2.5 group"
          >
            <span className="hairline-v h-10 sm:h-12 transition-all duration-500 group-hover:h-16" />
            <span className="font-tech text-[11px] tracking-[0.22em] uppercase text-[#ddd3c8] group-hover:text-[#f69f33] transition-colors">
              {t(UI_COPY.home.scrollDown)}
            </span>
          </button>

          <span className="hidden md:block font-tech text-[11px] tracking-[0.2em] uppercase text-[#8f8f8f]">
            {t(UI_COPY.home.heroMetaRight)}
          </span>
        </div>
      </section>

      {/* ═══ 2. BIO STATEMENT (100vh) ═══ */}
      <section
        id="reel-section"
        className="relative min-h-[85vh] flex items-center justify-center px-[6%] md:px-[10%] py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d0b0e]/85 to-transparent pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1100px] mx-auto text-center gsap-reveal">
          <span className="font-tech text-xs tracking-[0.24em] uppercase text-[#f69f33] mb-5 block">
            {t(UI_COPY.home.reelEyebrow)}
          </span>

          <p className="text-2xl sm:text-3xl md:text-4xl text-white leading-[1.55] max-w-3xl mx-auto font-light">
            {t(UI_COPY.home.reelStatement)}
          </p>

          <div className="hairline-v h-14 mx-auto my-10" />

          <div className="flex flex-wrap justify-center gap-5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm hover:brightness-110 transition-all"
            >
              <span>{t(UI_COPY.home.exploreAll)}</span>
              {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/20 hover:border-[#f69f33]/70 text-[#ddd3c8] hover:text-white text-sm transition-colors"
            >
              {t(UI_COPY.nav.about)}
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 3. PROJECTS 3D CURVED WEBGL CAROUSEL ═══ */}
      <section className="relative py-20 overflow-hidden">
        <div className="text-center mb-4 px-[6%] gsap-reveal">
          <SplitHeading
            as="h2"
            text={t(UI_COPY.nav.projects)}
            className="heading-a text-5xl sm:text-6xl md:text-7xl text-white"
          />
        </div>
        <ProjectsCarousel3D headingAs="h2" />
      </section>

      {/* ═══ 4. SERVICES / CAPABILITIES (Simple line icon + title + 1-2 lines description) ═══ */}
      <section className="relative py-24 px-[6%] md:px-[10%]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14 gsap-reveal">
            <SplitHeading
              as="h2"
              text={t(UI_COPY.home.servicesHeading)}
              className="heading-a text-5xl sm:text-6xl md:text-7xl text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {SERVICES.map((service, idx) => {
              const IconComponent = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Link
                  key={service.id}
                  to="/services"
                  className="group relative rounded-2xl border border-white/15 bg-[#121016]/90 backdrop-blur-sm p-8 flex flex-col justify-between min-h-[280px] hover:border-[#f69f33]/60 transition-all duration-500 gsap-reveal"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl border border-[#f69f33]/40 bg-[#f69f33]/10 flex items-center justify-center text-[#f69f33] group-hover:scale-105 transition-transform">
                      <IconComponent size={22} strokeWidth={1.5} />
                    </div>
                    <span className="font-tech text-sm tracking-[0.2em] text-[#c5bdad]">
                      {service.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="heading-b text-2xl sm:text-3xl text-white group-hover:text-[#ffc369] transition-colors">
                      {t(service.title)}
                    </h3>
                    <p className="text-sm sm:text-base text-[#ddd3c8] leading-relaxed mt-3">
                      {t(service.description)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 5. CONTACT FORM CTA (Clear bordered inputs + isolated from 3D lines) ═══ */}
      <section className="relative py-28 px-[6%] md:px-[10%]">
        <div className="relative z-20 max-w-[700px] mx-auto rounded-3xl bg-[#0d0b0e]/92 backdrop-blur-md border border-white/15 p-7 sm:p-12 text-center shadow-[0_30px_90px_rgba(0,0,0,0.85)] gsap-reveal">
          <SplitHeading
            as="h2"
            text={t(UI_COPY.home.contactHeading)}
            className="heading-a text-4xl sm:text-5xl md:text-6xl text-white"
          />
          <p className="text-sm sm:text-base text-[#ddd3c8] mt-4">{t(UI_COPY.home.contactSub)}</p>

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

      <div className="pt-4 flex flex-col items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm hover:brightness-110 transition-all shadow-[0_12px_35px_rgba(246,159,51,0.28)]"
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
