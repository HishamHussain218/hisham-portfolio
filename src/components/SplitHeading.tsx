import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
}

export function SplitHeading({ text, as = 'h2', className = '', immediate = false }: SplitHeadingProps) {
  const { isRTL } = useLanguage();
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const units = el.querySelectorAll('.split-unit');
    if (!units.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          units,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: isRTL ? 0.06 : 0.022,
            ease: 'power3.out',
            delay: 0.25,
          }
        );
      } else {
        gsap.fromTo(
          units,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: isRTL ? 0.055 : 0.018,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, isRTL, immediate]);

  const Tag = as;

  // In Arabic RTL, split by words so cursive ligatures remain intact.
  if (isRTL) {
    const words = text.split(' ');
    return (
      <Tag ref={containerRef} className={className}>
        {words.map((word, idx) => (
          <span key={idx} className="split-unit inline-block me-[0.26em]">
            {word}
          </span>
        ))}
      </Tag>
    );
  }

  // In English, split by word -> char for Midwam's staggered character animation without awkward mid-word wraps
  const words = text.split(' ');
  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap me-[0.26em]">
          {word.split('').map((char, cIdx) => (
            <span key={cIdx} className="split-unit inline-block">
              {char}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
