import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, PROJECTS, SERVICES, UI_COPY } from '../data/portfolioData';
import { ProjectVisualShowcase } from '../components/ProjectVisualShowcase';
import { SplitHeading } from '../components/SplitHeading';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const { t, isRTL } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const sectionsRef = useRef<HTMLDivElement>(null);

  const total = PROJECTS.length;
  const prevIdx = (slideIdx - 1 + total) % total;
  const nextIdx = (slideIdx + 1) % total;

  const prevSlide = () => setSlideIdx((i) => (i - 1 + total) % total);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % total);

  const scrollToReel = () => {
    document.getElementById('reel-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!sectionsRef.current) return;

    const ctx = gsap.context(() => {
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

      gsap.utils.toArray<HTMLElement>('.service-card-parallax').forEach((el) => {
        gsap.to(el.querySelector('.service-bg'), {
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
        });
      });
    }, sectionsRef.current);

    return () => ctx.revert();
  }, []);

  const visibleTriplet = [
    { project: PROJECTS[prevIdx], role: 'prev' as const, index: prevIdx },
    { project: PROJECTS[slideIdx], role: 'active' as const, index: slideIdx },
    { project: PROJECTS[nextIdx], role: 'next' as const, index: nextIdx },
  ];

  return (
    <div ref={sectionsRef} className="relative z-10">
      {/* ═══ 1. HERO SECTION (100vh) — UNCHANGED ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-[6%] md:px-[10%] pt-24 pb-28 text-center">
        <p className="subtitle-tech text-xs md:text-sm mb-6 tracking-[0.22em] text-[#f2af71]">
          {t(DESIGNER_PROFILE.name)}
        </p>

        <SplitHeading
          as="h1"
          immediate
          text={t(UI_COPY.home.heroTitle)}
          className="heading-a text-[3.5rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem] text-white max-w-5xl"
        />

        <h2 className="subtitle-tech text-xs sm:text-sm md:text-base mt-7 max-w-2xl leading-relaxed text-[#ddd3c8]">
          {t(UI_COPY.home.heroSub)}
        </h2>

        <button
          type="button"
          onClick={scrollToReel}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 group"
        >
          <span className="hairline-v h-14 transition-all duration-500 group-hover:h-20" />
          <span className="font-tech text-[11px] tracking-[0.22em] uppercase text-[#c5bdad] group-hover:text-[#f69f33] transition-colors">
            {t(UI_COPY.home.scrollDown)}
          </span>
        </button>
      </section>

      {/* ═══ 2. SHOWREEL / BIO STATEMENT (100vh) ═══ */}
      <section
        id="reel-section"
        className="relative min-h-screen flex items-center justify-center px-[6%] md:px-[10%] py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d0b0e]/80 to-transparent pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto text-center gsap-reveal">
          <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#f69f33] mb-6 block">
            {t(UI_COPY.home.reelEyebrow)}
          </span>

          <h2 className="heading-a text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white max-w-4xl mx-auto leading-[0.92]">
            {t(DESIGNER_PROFILE.title)}
          </h2>

          <div className="hairline-v h-14 mx-auto my-10" />

          <p className="text-lg md:text-xl text-[#ddd3c8] leading-[1.8] max-w-2xl mx-auto">
            {t(UI_COPY.home.reelStatement)}
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm hover:brightness-110 transition-all"
            >
              <span>{t(UI_COPY.home.exploreAll)}</span>
              {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/15 hover:border-[#f69f33]/60 text-[#ddd3c8] hover:text-white text-sm transition-colors"
            >
              {t(UI_COPY.nav.about)}
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 3. PROJECTS 3-TILE EDGE-TO-EDGE PEEK CAROUSEL (Exact Midwam Style) ═══ */}
      <section className="relative py-28 overflow-hidden">
        <div className="text-center mb-12 px-[6%] gsap-reveal">
          <SplitHeading
            as="h2"
            text={t(UI_COPY.nav.projects)}
            className="heading-a text-5xl sm:text-6xl md:text-7xl text-white"
          />
        </div>

        {/* Full-bleed 3-tile row: prev peeking left, active centered, next peeking right */}
        <div className="relative w-full flex items-center justify-center">
          {/* Minimal amber chevrons on left/right edges of active tile */}
          <button
            type="button"
            onClick={isRTL ? nextSlide : prevSlide}
            aria-label="Previous Project"
            className="absolute start-[14%] md:start-[24%] z-30 p-3 text-[#f69f33]/75 hover:text-[#ffc369] transition-all duration-300 hover:scale-110"
          >
            {isRTL ? <ChevronRight size={30} strokeWidth={1.5} /> : <ChevronLeft size={30} strokeWidth={1.5} />}
          </button>

          <button
            type="button"
            onClick={isRTL ? prevSlide : nextSlide}
            aria-label="Next Project"
            className="absolute end-[14%] md:end-[24%] z-30 p-3 text-[#f69f33]/75 hover:text-[#ffc369] transition-all duration-300 hover:scale-110"
          >
            {isRTL ? <ChevronLeft size={30} strokeWidth={1.5} /> : <ChevronRight size={30} strokeWidth={1.5} />}
          </button>

          <div className="w-full flex items-center justify-center gap-4 md:gap-7 px-0">
            {visibleTriplet.map(({ project, role, index }) => {
              const isCenter = role === 'active';

              if (isCenter) {
                return (
                  <Link
                    key={`${project.slug}-active`}
                    to={`/projects/${project.slug}`}
                    className="group relative w-[76vw] sm:w-[58vw] md:w-[44vw] max-w-[660px] aspect-[4/3] shrink-0 overflow-hidden transition-all duration-700"
                  >
                    <ProjectVisualShowcase slug={project.slug} variant="hero" className="w-full h-full" />
                    {/* Centered tall condensed white title overlaid directly on image */}
                    <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/45 group-hover:bg-black/30 transition-colors duration-500">
                      <h3 className="heading-a text-3xl sm:text-4xl md:text-5xl text-white text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] tracking-[0.08em]">
                        {t(project.name)}
                      </h3>
                    </div>
                  </Link>
                );
              }

              return (
                <button
                  key={`${project.slug}-${role}`}
                  type="button"
                  onClick={() => setSlideIdx(index)}
                  className="group relative w-[42vw] sm:w-[38vw] md:w-[32vw] max-w-[460px] aspect-[4/3] shrink-0 overflow-hidden opacity-35 hover:opacity-55 transition-all duration-700"
                >
                  <ProjectVisualShowcase slug={project.slug} variant="overview" className="w-full h-full" />
                  <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/35">
                    <span className="heading-a text-2xl sm:text-3xl md:text-4xl text-white/90 text-center tracking-[0.08em]">
                      {t(project.name)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 4. SERVICES — Two 60vh full-bleed cards (Midwam style) ═══ */}
      <section className="relative py-20 px-[6%] md:px-[10%]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14 gsap-reveal">
            <SplitHeading
              as="h2"
              text={t(UI_COPY.home.servicesHeading)}
              className="heading-a text-5xl sm:text-6xl md:text-7xl text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {SERVICES.slice(0, 2).map((service) => (
              <Link
                key={service.id}
                to="/services"
                className="service-card-parallax group relative block min-h-[55vh] md:min-h-[60vh] overflow-hidden gsap-reveal"
              >
                <div
                  className="service-bg absolute inset-0 transition-all duration-700 group-hover:scale-105"
                  style={{
                    background: `radial-gradient(ellipse at 30% 70%, ${service.accentHex}24, transparent 65%), linear-gradient(135deg, #141118 0%, #0a090c 100%)`,
                  }}
                />
                <div
                  className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-[120px] opacity-30 group-hover:opacity-55 transition-opacity duration-700"
                  style={{ backgroundColor: service.accentHex }}
                />
                <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
                  <span className="font-tech text-[11px] tracking-[0.2em] uppercase text-[#f69f33] mb-3">
                    {service.number}
                  </span>
                  <h3 className="heading-b text-3xl md:text-4xl lg:text-5xl text-white group-hover:text-[#ffc369] transition-colors duration-500">
                    {t(service.title)}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <Link
            to="/services"
            className="service-card-parallax group relative block min-h-[38vh] overflow-hidden mt-6 md:mt-8 gsap-reveal"
          >
            <div
              className="service-bg absolute inset-0 transition-all duration-700 group-hover:scale-105"
              style={{
                background: `radial-gradient(ellipse at 70% 60%, ${SERVICES[2].accentHex}24, transparent 65%), linear-gradient(135deg, #141118 0%, #0a090c 100%)`,
              }}
            />
            <div
              className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[120px] opacity-30 group-hover:opacity-55 transition-opacity duration-700"
              style={{ backgroundColor: SERVICES[2].accentHex }}
            />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
              <span className="font-tech text-[11px] tracking-[0.2em] uppercase text-[#f69f33] mb-3">
                {SERVICES[2].number}
              </span>
              <h3 className="heading-b text-3xl md:text-4xl lg:text-5xl text-white group-hover:text-[#ffc369] transition-colors duration-500">
                {t(SERVICES[2].title)}
              </h3>
            </div>
          </Link>
        </div>
      </section>

      {/* ═══ 5. CONTACT FORM CTA (Midwam transparent centered form) ═══ */}
      <section className="relative py-28 md:py-36 px-[6%] md:px-[10%]">
        <div className="max-w-[680px] mx-auto text-center gsap-reveal">
          <SplitHeading
            as="h2"
            text={t(UI_COPY.home.contactHeading)}
            className="heading-a text-5xl sm:text-6xl md:text-7xl text-white"
          />
          <p className="text-sm text-[#c5bdad] mt-4">{t(UI_COPY.home.contactSub)}</p>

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = `Portfolio Inquiry from ${name || 'Visitor'}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="mt-12 space-y-0 text-start">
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
  );
}
