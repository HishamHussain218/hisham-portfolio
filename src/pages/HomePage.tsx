import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Mail,
  Smartphone,
  Users,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, PROJECTS, SERVICES, UI_COPY } from '../data/portfolioData';
import { ProjectVisualShowcase } from '../components/ProjectVisualShowcase';
import { SplitHeading } from '../components/SplitHeading';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Smartphone, Layers, Users];

export function HomePage() {
  const { t, isRTL } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const sectionsRef = useRef<HTMLDivElement>(null);

  const total = PROJECTS.length;
  const prevSlide = () => setSlideIdx((i) => (i - 1 + total) % total);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - slideIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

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
    }, sectionsRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionsRef} className="relative z-10">
      {/* ═══ 1. HERO SECTION (100vh) — Name as largest text + Title right under ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-[6%] md:px-[10%] pt-24 pb-28 text-center">
        <SplitHeading
          as="h1"
          immediate
          text={t(UI_COPY.home.heroTitle)}
          className="heading-a text-[3rem] sm:text-[5rem] md:text-[7rem] lg:text-[8.5rem] text-white max-w-5xl"
        />

        <h2 className="subtitle-tech text-sm sm:text-base md:text-lg mt-6 max-w-2xl leading-relaxed text-[#f2af71]">
          {t(UI_COPY.home.heroSub)}
        </h2>

        <button
          type="button"
          onClick={scrollToReel}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 group"
        >
          <span className="hairline-v h-14 transition-all duration-500 group-hover:h-20" />
          <span className="font-tech text-xs tracking-[0.2em] uppercase text-[#ddd3c8] group-hover:text-[#f69f33] transition-colors">
            {t(UI_COPY.home.scrollDown)}
          </span>
        </button>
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

      {/* ═══ 3. PROJECTS CAROUSEL (Clean floating screens + smooth 3D slide animation) ═══ */}
      <section className="relative py-24 overflow-hidden">
        <div className="text-center mb-12 px-[6%] gsap-reveal">
          <SplitHeading
            as="h2"
            text={t(UI_COPY.nav.projects)}
            className="heading-a text-5xl sm:text-6xl md:text-7xl text-white"
          />
        </div>

        <div className="relative w-full">
          <button
            type="button"
            onClick={isRTL ? nextSlide : prevSlide}
            aria-label="Previous Project"
            className="absolute start-2 sm:start-[5%] md:start-[12%] top-[40%] -translate-y-1/2 z-30 p-3 rounded-full bg-[#0d0b0e]/75 border border-[#f69f33]/50 text-[#f69f33] hover:text-white hover:border-[#f69f33] hover:scale-110 transition-all duration-300"
          >
            {isRTL ? <ChevronRight size={26} strokeWidth={1.75} /> : <ChevronLeft size={26} strokeWidth={1.75} />}
          </button>

          <button
            type="button"
            onClick={isRTL ? prevSlide : nextSlide}
            aria-label="Next Project"
            className="absolute end-2 sm:end-[5%] md:end-[12%] top-[40%] -translate-y-1/2 z-30 p-3 rounded-full bg-[#0d0b0e]/75 border border-[#f69f33]/50 text-[#f69f33] hover:text-white hover:border-[#f69f33] hover:scale-110 transition-all duration-300"
          >
            {isRTL ? <ChevronLeft size={26} strokeWidth={1.75} /> : <ChevronRight size={26} strokeWidth={1.75} />}
          </button>

          <div
            className="relative w-full h-[360px] sm:h-[480px] md:h-[580px] flex items-center justify-center"
            style={{ perspective: '1600px' }}
          >
            {PROJECTS.map((project, idx) => {
              const offset = getOffset(idx);
              const isCenter = offset === 0;
              const isAdjacent = Math.abs(offset) === 1;
              const dirSign = isRTL ? -offset : offset;

              const translateX = dirSign * 78;
              const scale = isCenter ? 1 : isAdjacent ? 0.72 : 0.5;
              const rotateY = dirSign * -14;
              const opacity = isCenter ? 1 : isAdjacent ? 0.32 : 0;
              const zIndex = isCenter ? 20 : isAdjacent ? 10 : 0;

              return (
                <div
                  key={project.slug}
                  style={{
                    transform: `translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
                    opacity,
                    zIndex,
                    pointerEvents: isCenter || isAdjacent ? 'auto' : 'none',
                  }}
                  className="absolute w-[74vw] sm:w-[66vw] md:w-[56vw] max-w-[820px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                >
                  {isCenter ? (
                    <Link to={`/projects/${project.slug}`} className="group block">
                      <ProjectVisualShowcase slug={project.slug} variant="hero" />
                      <div className="pt-5 px-2 text-center">
                        <h3 className="heading-b text-3xl sm:text-4xl text-white group-hover:text-[#f69f33] transition-colors">
                          {t(project.name)}
                        </h3>
                        <p className="text-sm sm:text-base text-[#ddd3c8] mt-1.5">
                          {t(project.category)} &middot; {t(project.shortTagline)}
                        </p>
                      </div>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className="block w-full text-center"
                    >
                      <ProjectVisualShowcase slug={project.slug} variant="overview" />
                      <div className="pt-4 px-2">
                        <span className="heading-b text-2xl text-white/90 block">
                          {t(project.name)}
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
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

        <a
          href={`mailto:${DESIGNER_PROFILE.email}`}
          dir="ltr"
          className="text-sm text-[#f2af71] hover:text-white underline underline-offset-4 transition-colors"
        >
          {DESIGNER_PROFILE.email}
        </a>
      </div>

      {submitted && (
        <p className="text-sm text-[#6aff6a] text-center mt-2">{t(UI_COPY.form.readyMessage)}</p>
      )}
    </form>
  );
}
