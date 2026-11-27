import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [data-cursor="expand"]');
      setExpanded(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!enabled) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[150000] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Dual concentric orange rings */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 -ml-7 -mt-7 w-14 h-14 flex items-center justify-center will-change-transform"
      >
        <div
          className={`shrink-0 rounded-full border border-[#f69f33]/75 transition-all duration-300 flex items-center justify-center ${
            expanded ? 'w-14 h-14 border-[#ffc369] bg-[#f69f33]/10' : 'w-10 h-10'
          }`}
        >
          <div
            className={`shrink-0 rounded-full border border-[#f69f33]/35 transition-all duration-300 ${
              expanded ? 'w-9 h-9' : 'w-7 h-7'
            }`}
          />
        </div>
      </div>

      {/* Centered #f2af71 rotated diamond */}
      <div
        ref={innerRef}
        className="fixed top-0 left-0 -ml-[3px] -mt-[3px] will-change-transform"
      >
        <div className="w-[6px] h-[6px] bg-[#f2af71] rotate-45 shadow-[0_0_8px_#f69f33]" />
      </div>
    </div>
  );
}
