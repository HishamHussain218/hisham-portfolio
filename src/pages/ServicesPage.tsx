import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES, UI_COPY } from '../data/portfolioData';
import { SplitHeading } from '../components/SplitHeading';

gsap.registerPlugin(ScrollTrigger);

export function ServicesPage() {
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
      {/* ═══ HERO: Full-screen centered title ═══ */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-[6%] md:px-[10%] text-center">
        <span className="font-tech text-[11px] tracking-[0.26em] uppercase text-[#f69f33] mb-6">
          {t(UI_COPY.nav.services)}
        </span>

        <SplitHeading
          as="h1"
          immediate
          text={t(UI_COPY.home.servicesHeading)}
          className="heading-a text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white"
        />

        <div className="hairline-v h-14 my-10" />

        <p className="text-base md:text-lg text-[#c5bdad] max-w-2xl leading-[1.75]">
          {t({
            en: 'Focused UI/UX and product design services covering apps, end-to-end product execution, and usability testing with real users.',
            ar: 'خدمات متخصصة في تصميم واجهات وتجربة المستخدم للتطبيقات، وتصميم المنتجات من الفكرة للتصميم النهائي، واختبارها مع مستخدمين حقيقيين.',
          })}
        </p>
      </section>

      {/* ═══ SERVICES: Full editorial numbered sections (Midwam service detail style) ═══ */}
      <section className="py-10 px-[6%] md:px-[10%]">
        <div className="max-w-[1100px] mx-auto">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="gsap-reveal py-20 md:py-28 border-b border-white/[0.06] first:border-t"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                {/* Left: Number + Title */}
                <div className="lg:col-span-5">
                  <span className="font-tech text-sm tracking-[0.2em] text-[#f69f33] block mb-4">
                    {service.number}
                  </span>

                  <h2 className="heading-b text-4xl md:text-5xl lg:text-6xl text-white leading-[0.98]">
                    {t(service.title)}
                  </h2>

                  <p className="font-tech text-[11px] tracking-[0.18em] uppercase text-[#8f8f8f] mt-4">
                    {t(service.subtitle)}
                  </p>
                </div>

                {/* Right: Description + Deliverables */}
                <div className="lg:col-span-7 space-y-8 pt-2">
                  <p className="text-lg text-[#ddd3c8] leading-[1.8] font-light">
                    {t(service.description)}
                  </p>

                  <div className="space-y-0">
                    {service.deliverables.map((item, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-start gap-4 py-5 border-b border-white/[0.06] last:border-0 text-base text-[#c5bdad]"
                      >
                        <span className="font-tech text-sm text-[#f69f33] shrink-0 mt-0.5">
                          {String(dIdx + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-[1.6]">{t(item)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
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
              <span>{t(UI_COPY.home.exploreAll)}</span>
              {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/15 hover:border-[#f69f33] text-sm text-[#ddd3c8] transition-colors"
            >
              {t(UI_COPY.nav.contact)}
            </Link>
          </div>

          <div className="hairline-h w-full mt-16" />
        </div>
      </section>
    </div>
  );
}
