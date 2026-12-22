import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { LocalizedText } from '../types/portfolio';

interface PrototypeStep {
  id: string;
  label: LocalizedText;
  src: string;
  hotspot?: {
    xPercent: number;
    yPercent: number;
    hint: LocalizedText;
  };
}

interface PrototypeConfig {
  kind: 'mobile' | 'desktop';
  steps: PrototypeStep[];
}

const PROTOTYPE_DATA: Record<string, PrototypeConfig> = {
  'fi-el-sekka': {
    kind: 'mobile',
    steps: [
      {
        id: 'splash',
        label: { en: 'Splash Screen', ar: 'شاشة البداية' },
        src: '/assets/projects/fi-el-sekka/1.jpg',
        hotspot: { xPercent: 50, yPercent: 82, hint: { en: 'Tap to start', ar: 'اضغط للبدء' } },
      },
      {
        id: 'onboarding',
        label: { en: 'Onboarding', ar: 'التعريف بالتطبيق' },
        src: '/assets/projects/fi-el-sekka/3.jpg',
        hotspot: { xPercent: 50, yPercent: 86, hint: { en: 'Continue to Home', ar: 'انتقل للرئيسية' } },
      },
      {
        id: 'home',
        label: { en: 'Home & Booking', ar: 'الرئيسية والحجوزات' },
        src: '/assets/projects/fi-el-sekka/2.jpg',
        hotspot: { xPercent: 50, yPercent: 55, hint: { en: 'Explore route', ar: 'استكشف الرحلة' } },
      },
    ],
  },
  foubee: {
    kind: 'mobile',
    steps: [
      {
        id: 'splash',
        label: { en: 'Splash Screen', ar: 'شاشة البداية' },
        src: '/assets/projects/foubee/1.jpg',
        hotspot: { xPercent: 50, yPercent: 82, hint: { en: 'Get started', ar: 'ابدأ الآن' } },
      },
      {
        id: 'onboarding',
        label: { en: 'Onboarding', ar: 'تهيئة الحساب' },
        src: '/assets/projects/foubee/3.jpg',
        hotspot: { xPercent: 50, yPercent: 86, hint: { en: 'Open Child Home', ar: 'افتح لوحة الطفل' } },
      },
      {
        id: 'home',
        label: { en: 'Child Home', ar: 'الرئيسية للطفل' },
        src: '/assets/projects/foubee/2.jpg',
        hotspot: { xPercent: 50, yPercent: 48, hint: { en: 'View daily tasks', ar: 'عرض المهام اليومية' } },
      },
    ],
  },
  foxus: {
    kind: 'mobile',
    steps: [
      {
        id: 'splash',
        label: { en: 'Splash Screen', ar: 'شاشة البداية' },
        src: '/assets/projects/foxus/1.jpg',
        hotspot: { xPercent: 50, yPercent: 80, hint: { en: 'Enter Foxus', ar: 'دخول التطبيق' } },
      },
      {
        id: 'onboarding',
        label: { en: 'Foxus Has It All', ar: 'اكتشف المميزات' },
        src: '/assets/projects/foxus/3.jpg',
        hotspot: { xPercent: 50, yPercent: 86, hint: { en: 'Browse marketplace', ar: 'تصفح السوق' } },
      },
      {
        id: 'home',
        label: { en: 'Marketplace Home', ar: 'الصفحة الرئيسية' },
        src: '/assets/projects/foxus/2.jpg',
        hotspot: { xPercent: 50, yPercent: 42, hint: { en: 'Explore categories', ar: 'استكشف الفئات' } },
      },
    ],
  },
  tamayyoz: {
    kind: 'desktop',
    steps: [
      {
        id: 'home',
        label: { en: 'Student Dashboard', ar: 'لوحة الطالب' },
        src: '/assets/projects/tamayyoz/1.jpg',
        hotspot: { xPercent: 52, yPercent: 62, hint: { en: 'Resume course', ar: 'أكمل الكورس' } },
      },
      {
        id: 'profile',
        label: { en: 'Instructor & Courses', ar: 'المعلم والدورات' },
        src: '/projects/tamayyoz/2.jpg',
        hotspot: { xPercent: 50, yPercent: 50, hint: { en: 'Open library', ar: 'افتح المكتبة' } },
      },
      {
        id: 'library',
        label: { en: 'Books & Library', ar: 'المكتبة والكتب' },
        src: '/projects/tamayyoz/3.jpg',
        hotspot: { xPercent: 50, yPercent: 50, hint: { en: 'Back to dashboard', ar: 'العودة للوحة' } },
      },
    ],
  },
  'b2-souq': {
    kind: 'desktop',
    steps: [
      {
        id: 'store',
        label: { en: 'Storefront Home', ar: 'رئيسية المتجر' },
        src: '/assets/projects/b2-souq/1.jpg',
        hotspot: { xPercent: 25, yPercent: 18, hint: { en: 'Open Help Center', ar: 'افتح مركز المساعدة' } },
      },
      {
        id: 'help-home',
        label: { en: 'Help Center', ar: 'مركز المساعدة' },
        src: '/projects/b2-souq/1.png',
        hotspot: { xPercent: 50, yPercent: 55, hint: { en: 'Browse Account FAQ', ar: 'تصفح أسئلة الحساب' } },
      },
      {
        id: 'article',
        label: { en: 'Self-Service Article', ar: 'مقال المساعدة' },
        src: '/projects/b2-souq/3.png',
        hotspot: { xPercent: 50, yPercent: 45, hint: { en: 'Back to Store', ar: 'العودة للمتجر' } },
      },
    ],
  },
  'solutions-castle': {
    kind: 'desktop',
    steps: [
      {
        id: 'hero',
        label: { en: 'Hero & Accreditations', ar: 'الواجهة والاعتمادات' },
        src: '/assets/projects/solutions-castle/1.jpg',
        hotspot: { xPercent: 85, yPercent: 46, hint: { en: 'Explore Solutions', ar: 'استكشف الحلول' } },
      },
      {
        id: 'solutions',
        label: { en: 'IT & AI Solutions', ar: 'حلول الـ IT والذكاء الاصطناعي' },
        src: '/assets/projects/solutions-castle/2.jpg',
        hotspot: { xPercent: 50, yPercent: 50, hint: { en: 'Back to Hero', ar: 'العودة للأعلى' } },
      },
    ],
  },
};

export function InteractivePrototype({ slug }: { slug: string }) {
  const { t, isRTL } = useLanguage();
  const config = PROTOTYPE_DATA[slug] ?? PROTOTYPE_DATA['fi-el-sekka'];
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const viewportRef = useRef<HTMLDivElement>(null);

  const total = config.steps.length;
  const activeStep = config.steps[stepIdx];

  useEffect(() => {
    setStepIdx(0);
    setAutoPlay(true);
  }, [slug]);

  // Smooth auto-play cycle + gentle vertical scroll preview inside the device frame
  useEffect(() => {
    if (!autoPlay) return;

    const el = viewportRef.current;
    if (el) {
      el.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      const scrollTimer = window.setTimeout(() => {
        if (el.scrollHeight > el.clientHeight + 20) {
          el.scrollTo({ top: el.scrollHeight - el.clientHeight, behavior: 'smooth' });
        }
      }, 950);

      const nextTimer = window.setTimeout(() => {
        setStepIdx((prev) => (prev + 1) % total);
      }, 3600);

      return () => {
        window.clearTimeout(scrollTimer);
        window.clearTimeout(nextTimer);
      };
    }

    const fallbackTimer = window.setTimeout(() => {
      setStepIdx((prev) => (prev + 1) % total);
    }, 3600);
    return () => window.clearTimeout(fallbackTimer);
  }, [autoPlay, stepIdx, total]);

  const selectStep = (next: number) => {
    setAutoPlay(false);
    setStepIdx(((next % total) + total) % total);
    viewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHotspotClick = () => {
    selectStep(stepIdx + 1);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Prototype Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-2">
        <div className="flex flex-wrap items-center gap-2">
          {config.steps.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => selectStep(idx)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm transition-all border ${
                idx === stepIdx
                  ? 'border-[#f69f33] bg-[#f69f33]/15 text-[#ffc369] font-medium'
                  : 'border-white/15 text-[#c5bdad] hover:text-white hover:border-white/30'
              }`}
            >
              0{idx + 1} &middot; {t(step.label)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-[#f69f33]/60 text-xs sm:text-sm text-[#ddd3c8] hover:text-white transition-colors"
          >
            {autoPlay ? <Pause size={14} className="text-[#f69f33]" /> : <Play size={14} className="text-[#f69f33]" />}
            <span>{autoPlay ? t({ en: 'Auto-Playing', ar: 'تشغيل تلقائي' }) : t({ en: 'Auto-Play', ar: 'تشغيل تلقائي' })}</span>
          </button>

          <button
            type="button"
            onClick={() => selectStep(0)}
            aria-label="Restart Prototype"
            className="p-2 rounded-full border border-white/15 hover:border-[#f69f33]/60 text-[#c5bdad] hover:text-white transition-colors"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Interactive Device Stage */}
      <div className="relative flex items-center justify-center gap-3 sm:gap-6">
        <button
          type="button"
          onClick={() => selectStep(isRTL ? stepIdx + 1 : stepIdx - 1)}
          aria-label="Previous Screen"
          className="hidden sm:flex p-3 rounded-full glass-pill text-[#f69f33] hover:text-white shrink-0"
        >
          {isRTL ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>

        {config.kind === 'mobile' ? (
          /* Interactive Scrollable iPhone Frame */
          <div className="relative w-full max-w-[330px] rounded-[42px] p-2.5 bg-gradient-to-b from-[#2f2f37] via-[#18181d] to-[#23232a] ring-1 ring-white/20 shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
            <div
              ref={viewportRef}
              onWheel={() => setAutoPlay(false)}
              onTouchStart={() => setAutoPlay(false)}
              className="relative h-[580px] sm:h-[630px] rounded-[34px] overflow-y-auto overflow-x-hidden bg-black scroll-smooth"
            >
              <img
                key={activeStep.src}
                src={activeStep.src}
                alt={t(activeStep.label)}
                className="w-full h-auto block animate-[fadeIn_0.35s_ease-out]"
              />

              {/* Interactive Pulsing Hotspot */}
              {activeStep.hotspot && (
                <button
                  type="button"
                  onClick={handleHotspotClick}
                  style={{
                    left: `${activeStep.hotspot.xPercent}%`,
                    top: `${activeStep.hotspot.yPercent}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group z-20"
                  title={t(activeStep.hotspot.hint)}
                >
                  <span className="absolute inset-0 rounded-full bg-[#f69f33] animate-ping opacity-60" />
                  <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#f69f33]/90 text-[#0d0b0e] shadow-[0_0_24px_rgba(246,159,51,0.8)] border-2 border-white">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0d0b0e]" />
                  </span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Interactive Scrollable Desktop / Laptop Frame */
          <div className="relative w-full max-w-[880px]">
            <div className="rounded-t-2xl p-2 sm:p-3 bg-gradient-to-b from-[#27272e] to-[#15151a] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between px-2 pb-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                </div>
                <span className="font-tech text-[11px] tracking-[0.16em] text-[#c5bdad] uppercase">
                  {t(activeStep.label)}
                </span>
                <span className="w-8" />
              </div>

              <div
                ref={viewportRef}
                onWheel={() => setAutoPlay(false)}
                onTouchStart={() => setAutoPlay(false)}
                className="relative h-[340px] sm:h-[460px] md:h-[520px] rounded-lg overflow-y-auto overflow-x-hidden bg-white scroll-smooth"
              >
                <img
                  key={activeStep.src}
                  src={activeStep.src}
                  alt={t(activeStep.label)}
                  className="w-full h-auto block"
                />

                {activeStep.hotspot && (
                  <button
                    type="button"
                    onClick={handleHotspotClick}
                    style={{
                      left: `${activeStep.hotspot.xPercent}%`,
                      top: `${activeStep.hotspot.yPercent}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group z-20"
                    title={t(activeStep.hotspot.hint)}
                  >
                    <span className="absolute inset-0 rounded-full bg-[#f69f33] animate-ping opacity-60" />
                    <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#f69f33]/90 text-[#0d0b0e] shadow-[0_0_24px_rgba(246,159,51,0.8)] border-2 border-white">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0d0b0e]" />
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="mx-[-2.5%] h-3 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-[#3f3f48] via-[#27272e] to-[#16161b] border-t border-white/20">
              <div className="w-20 h-1 rounded-b-md bg-[#18181d] mx-auto" />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => selectStep(isRTL ? stepIdx - 1 : stepIdx + 1)}
          aria-label="Next Screen"
          className="hidden sm:flex p-3 rounded-full glass-pill text-[#f69f33] hover:text-white shrink-0"
        >
          {isRTL ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Hint under prototype */}
      <p className="text-center text-xs sm:text-sm text-[#c5bdad] mt-5">
        {t({
          en: 'Scroll inside the device screen, click the pulsing amber hotspot, or let Auto-Play walk through key screens.',
          ar: 'يمكنك التمرير داخل شاشة الجهاز، أو الضغط على النقطة التفاعلية، أو ترك التشغيل التلقائي يستعرض أهم الشاشات.',
        })}
      </p>
    </div>
  );
}
