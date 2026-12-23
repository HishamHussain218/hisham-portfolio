import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE, SERVICES, UI_COPY } from '../data/portfolioData';
import { SplitHeading } from '../components/SplitHeading';

gsap.registerPlugin(ScrollTrigger);

export function AboutPage() {
  const { t, isRTL } = useLanguage();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    }, contentRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={contentRef} className="relative z-10">
      {/* ═══ HERO: Full-screen centered name + title (Midwam about hero) ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-[6%] md:px-[10%] text-center">
        <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#f69f33] mb-6">
          {t(UI_COPY.nav.about)}
        </span>

        <SplitHeading
          as="h1"
          immediate
          text={t(DESIGNER_PROFILE.name)}
          className="heading-a text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white"
        />

        <div className="hairline-v h-16 my-10" />

        <p className="subtitle-tech text-sm sm:text-base text-[#f2af71] max-w-xl">
          {t(DESIGNER_PROFILE.title)}
        </p>
      </section>

      {/* ═══ MANIFESTO: Big editorial statement (Midwam story section) ═══ */}
      <section className="py-28 md:py-36 px-[6%] md:px-[10%]">
        <div className="max-w-[1100px] mx-auto gsap-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
            <div className="lg:col-span-7">
              <SplitHeading
                as="h2"
                text={t({
                  en: 'DESIGNING PRODUCTS PEOPLE ACTUALLY USE',
                  ar: 'تصميم منتجات يستخدمها الناس فعلاً',
                })}
                className="heading-a text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[0.92]"
              />
            </div>
            <div className="lg:col-span-5 space-y-6 pt-4">
              <p className="text-lg text-white leading-[1.75] font-light">
                {t(DESIGNER_PROFILE.bio)}
              </p>
              <p className="text-base text-[#c5bdad] leading-[1.75]">
                {t({
                  en: 'Every project starts with structuring real user flows across mobile apps and web platforms — whether helping parents guide child routines in Arabic RTL, unifying marketplaces across English and Arabic, making daily commutes predictable, building self-service help centers, or designing bold Neo-Brutalist learning ecosystems.',
                  ar: 'يبدأ كل مشروع بتنظيم مسارات المستخدم الحقيقية عبر تطبيقات الموبايل ومنصات الويب — سواء في مساعدة الأهل على متابعة روتين أطفالهم بالعربية، أو توحيد الأسواق الرقمية بالعربية والإنجليزية، أو تنظيم المواصلات اليومية، أو بناء مراكز مساعدة ذاتية، أو تصميم منصات تعليمية جريئة.',
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DESIGN PILLARS (Midwam values section) ═══ */}
      <section className="py-20 md:py-28 px-[6%] md:px-[10%]">
        <div className="max-w-[1100px] mx-auto">
          <div className="hairline-h w-full mb-20" />

          <div className="gsap-reveal text-center mb-14">
            <SplitHeading
              as="h2"
              text={t(UI_COPY.home.pillarsHeading)}
              className="heading-a text-4xl sm:text-5xl md:text-6xl text-white"
            />
          </div>

          <div className="gsap-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-white/[0.06]">
            {UI_COPY.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-8 border-b border-e border-white/[0.06] first:border-s"
              >
                <p className="font-tech text-3xl font-semibold text-[#f69f33] tracking-wider mb-4">
                  <span dir="ltr" className="inline-block">{pillar.value}</span>
                </p>
                <h3 className="text-base font-semibold text-white mb-2">{t(pillar.label)}</h3>
                <p className="text-sm text-[#8f8f8f] leading-relaxed">{t(pillar.desc)}</p>
              </div>
            ))}
          </div>

          <div className="hairline-h w-full mt-20" />
        </div>
      </section>

      {/* ═══ FOCUS AREAS (services summary with editorial numbering) ═══ */}
      <section className="py-20 md:py-28 px-[6%] md:px-[10%]">
        <div className="max-w-[1100px] mx-auto">
          <div className="gsap-reveal mb-14">
            <span className="font-tech text-[11px] tracking-[0.24em] uppercase text-[#f69f33]">
              {t({ en: 'WHAT I DO', ar: 'ما أقدمه' })}
            </span>
          </div>

          <div className="space-y-0">
            {SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="gsap-reveal py-10 border-b border-white/[0.06] first:border-t grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-1">
                  <span className="font-tech text-lg text-[#f69f33]">{srv.number}</span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-2xl md:text-3xl font-semibold text-white">{t(srv.title)}</h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-base text-[#c5bdad] leading-[1.75]">{t(srv.description)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="py-24 md:py-32 px-[6%] text-center">
        <div className="max-w-4xl mx-auto gsap-reveal">
          <div className="hairline-h w-full mb-16" />

          <div className="flex flex-wrap justify-center gap-5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#f69f33] to-[#dd5e20] text-[#0d0b0e] font-semibold text-sm"
            >
              <span>{t(UI_COPY.nav.projects)}</span>
              {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
            <a
              href={`mailto:${DESIGNER_PROFILE.email}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/15 hover:border-[#f69f33] text-sm text-[#ddd3c8] transition-colors"
            >
              <Mail size={16} />
              <span>{t(UI_COPY.nav.contact)}</span>
            </a>
          </div>

          <div className="hairline-h w-full mt-16" />
        </div>
      </section>
    </div>
  );
}
