import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { getProjectBySlug, PROJECTS, UI_COPY } from '../data/portfolioData';
import { ProjectVisualShowcase } from '../components/ProjectVisualShowcase';
import { RequestToViewModal } from '../components/RequestToViewModal';
import { SplitHeading } from '../components/SplitHeading';

const InteractivePrototype = lazy(() =>
  import('../components/InteractivePrototype').then((m) => ({ default: m.InteractivePrototype }))
);

gsap.registerPlugin(ScrollTrigger);

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { hash } = useLocation();
  const { t, isRTL } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    if (hash === '#prototype') {
      const timer = window.setTimeout(() => {
        document.getElementById('prototype')?.scrollIntoView({ behavior: 'smooth' });
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, [hash, slug]);

  // Parallax and fade-in animations on editorial sections
  useEffect(() => {
    if (!contentRef.current || !project) return;

    const ctx = gsap.context(() => {
      // Fade-in + slide-up for editorial blocks
      gsap.utils.toArray<HTMLElement>('.editorial-block').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 82%', once: true },
          }
        );
      });

      // Parallax on showcase visuals
      gsap.utils.toArray<HTMLElement>('.parallax-visual').forEach((el) => {
        gsap.to(el, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });
    }, contentRef.current);

    return () => ctx.revert();
  }, [project, slug]);

  if (!project) {
    return (
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-[6%] text-center pt-24">
        <h1 className="heading-b text-5xl text-white">
          {t({ en: 'Project Not Found', ar: 'المشروع غير موجود' })}
        </h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f69f33] text-[#0d0b0e] font-semibold text-sm"
        >
          {t(UI_COPY.actions.backToProjects)}
        </Link>
      </div>
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div ref={contentRef} className="relative z-10">

      {/* ═══ HERO: Full-bleed dark gradient + centered title + vertical hairline ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-[6%] md:px-[10%] overflow-hidden">
        {/* Background accent glow */}
        <div
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65vw] max-w-[700px] h-[65vw] max-h-[700px] rounded-full blur-[150px] opacity-20"
          style={{ backgroundColor: project.accentHex }}
        />

        {/* Category eyebrow */}
        <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#f69f33] mb-6">
          {project.indexLabel} &mdash; {t(project.category)}
        </span>

        {/* Large centered title */}
        <SplitHeading
          as="h1"
          immediate
          text={t(project.name)}
          className="heading-a text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] text-white text-center"
        />

        {/* Vertical orange hairline */}
        <div className="hairline-v h-20 my-10" />

        {/* Bold subheading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center max-w-3xl leading-snug">
          {t(project.shortTagline)}
        </h2>

        {/* Overview paragraph */}
        <p className="text-sm sm:text-base text-[#c5bdad] leading-[1.8] text-center max-w-2xl mt-7">
          {t(project.description)}
        </p>

        {/* Meta tags */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <span className="font-tech text-xs tracking-[0.14em] uppercase px-4 py-1.5 rounded-full border border-white/20 text-[#eee6dc]">
            {t(project.platform)}
          </span>
          <span className="font-tech text-xs tracking-[0.14em] uppercase px-4 py-1.5 rounded-full border border-white/20 text-[#eee6dc]">
            {t(project.uiLanguage)}
          </span>
        </div>
      </section>

      {/* ═══ LARGE CENTERED SHOWCASE VISUAL (11-column feel with parallax) ═══ */}
      <section className="px-[4%] md:px-[8%] py-8 editorial-block">
        <div className="max-w-[1200px] mx-auto parallax-visual">
          <ProjectVisualShowcase
            slug={project.slug}
            variant="hero"
            className="min-h-[400px] md:min-h-[520px] lg:min-h-[560px]"
          />
        </div>
      </section>

      {/* ═══ INTERACTIVE PROTOTYPE PLAYER (Auto-Play + Real Scroll + Hotspots) ═══ */}
      <section id="prototype" className="py-16 md:py-24 px-[6%] md:px-[10%]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 font-tech text-xs tracking-[0.22em] uppercase text-[#f69f33] mb-3">
              <Play size={12} />
              <span>{t({ en: 'INTERACTIVE PROTOTYPE', ar: 'تجربة تفاعلية مباشرة' })}</span>
            </span>
            <h2 className="heading-a text-4xl sm:text-5xl text-white">
              {t({ en: 'EXPLORE THE SCREENS LIVE', ar: 'جرّب شاشات المشروع بنفسك' })}
            </h2>
          </div>

          <Suspense
            fallback={
              <div className="h-[420px] flex items-center justify-center text-sm text-[#c5bdad]">
                {t({ en: 'Loading interactive prototype...', ar: 'جاري تحميل البروتوتايب التفاعلي...' })}
              </div>
            }
          >
            <InteractivePrototype slug={project.slug} />
          </Suspense>
        </div>
      </section>

      {/* ═══ EDITORIAL SECTIONS (Midwam alternating flow) ═══ */}
      {project.editorial.map((section) => (
        <section key={section.id} className="py-20 md:py-32 px-[6%] md:px-[10%]">
          <div className="max-w-[1100px] mx-auto">

            {/* Layout: statement-left → big heading on left, paragraphs on right */}
            {section.layout === 'statement-left' && (
              <div className="editorial-block grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
                <div className="lg:col-span-7">
                  <SplitHeading
                    as="h2"
                    text={t(section.heading)}
                    className="heading-a text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[0.95]"
                  />
                </div>
                <div className="lg:col-span-5 space-y-5 pt-2">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-base text-[#c5bdad] leading-[1.75]">
                      {t(p)}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Layout: centered → centered heading + centered paragraph */}
            {section.layout === 'centered' && (
              <div className="editorial-block text-center max-w-3xl mx-auto">
                <SplitHeading
                  as="h2"
                  text={t(section.heading)}
                  className="heading-a text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white"
                />
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-[#c5bdad] leading-[1.75] mt-6">
                    {t(p)}
                  </p>
                ))}
              </div>
            )}

            {/* Layout: split-right-heading → paragraphs left, big heading right */}
            {section.layout === 'split-right-heading' && (
              <div className="editorial-block grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-base text-[#c5bdad] leading-[1.75]">
                      {t(p)}
                    </p>
                  ))}
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <SplitHeading
                    as="h2"
                    text={t(section.heading)}
                    className="heading-a text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[0.95]"
                  />
                </div>
              </div>
            )}

            {/* Visual showcase after each editorial section */}
            {section.visualType && (
              <div className="mt-16 md:mt-20 parallax-visual editorial-block">
                <ProjectVisualShowcase
                  slug={project.slug}
                  variant={section.visualType === 'flow' ? 'flow' : 'overview'}
                  className="min-h-[340px] md:min-h-[440px]"
                />
              </div>
            )}
          </div>
        </section>
      ))}

      {/* ═══ HIGHLIGHTS & FLOWS SECTION (editorial two-column with dividers) ═══ */}
      <section className="py-24 md:py-32 px-[6%] md:px-[10%]">
        <div className="max-w-[1100px] mx-auto">
          <div className="hairline-h w-full mb-16" />

          <div className="editorial-block grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="heading-b text-3xl md:text-4xl text-white mb-10">
                {t({ en: 'KEY HIGHLIGHTS', ar: 'أبرز الملامح' })}
              </h3>
              <ul className="space-y-6">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 text-base text-[#ddd3c8] pb-6 border-b border-white/[0.06] last:border-0"
                  >
                    <span className="font-tech text-lg text-[#f69f33] font-semibold shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="leading-[1.7]">{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="heading-b text-3xl md:text-4xl text-white mb-10">
                {t({ en: 'USER FLOWS', ar: 'مسارات الاستخدام' })}
              </h3>
              <ul className="space-y-6">
                {project.flows.map((flow, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 text-base text-[#ddd3c8] pb-6 border-b border-white/[0.06] last:border-0"
                  >
                    <span className="w-2.5 h-2.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: project.accentHex }} />
                    <span className="leading-[1.7]">{t(flow)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ REQUEST TO VIEW CTA (Midwam bottom ring icon + link style) ═══ */}
      <section className="py-28 md:py-36 px-[6%] text-center">
        <div className="max-w-4xl mx-auto">
          <div className="hairline-h w-full mb-20" />

          {/* Request CTA */}
          <div className="mb-16">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm hover:brightness-110 transition-all shadow-[0_0_60px_rgba(246,159,51,0.15)]"
            >
              <Lock size={16} />
              <span>{t(UI_COPY.actions.requestToView)}</span>
            </button>
          </div>

          {/* Circular ring icon (Midwam bottom CTA motif) + navigation links */}
          <Link
            to="/projects"
            className="group inline-flex flex-col items-center gap-5"
          >
            <span className="w-16 h-16 rounded-full border-[1.5px] border-[#f69f33]/40 group-hover:border-[#f69f33] flex items-center justify-center transition-all duration-400">
              <span className="w-3 h-3 bg-[#f2af71] rotate-45 group-hover:scale-125 transition-transform duration-400" />
            </span>
            <span className="font-tech text-[12px] tracking-[0.24em] uppercase text-[#ddd3c8] group-hover:text-[#f69f33] transition-colors inline-flex items-center gap-2">
              <span>{t(UI_COPY.actions.seeAllProjects)}</span>
              {isRTL ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </span>
          </Link>

          {/* Next project link */}
          <div className="mt-10">
            <Link
              to={`/projects/${nextProject.slug}`}
              className="font-tech text-sm tracking-[0.16em] uppercase text-[#c5bdad] hover:text-[#f69f33] transition-colors duration-300"
            >
              {t({ en: 'Next project:', ar: 'المشروع التالي:' })} <span className="text-white">{t(nextProject.name)}</span>
            </Link>
          </div>

          <div className="hairline-h w-full mt-20" />
        </div>
      </section>

      <RequestToViewModal
        project={modalOpen ? project : null}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
