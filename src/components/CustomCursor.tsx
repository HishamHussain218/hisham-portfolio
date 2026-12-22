import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isVisible = false;
    let isExpanded = false;
    let rafId = 0;

    const applyExpanded = (next: boolean) => {
      if (isExpanded === next) return;
      isExpanded = next;
      const scale = next ? 'scale(1.38)' : 'scale(1)';
      if (ring1Ref.current) {
        ring1Ref.current.style.transform = scale;
        ring1Ref.current.style.borderColor = next ? '#ffc369' : 'rgba(246, 159, 51, 0.75)';
        ring1Ref.current.style.backgroundColor = next ? 'rgba(246, 159, 51, 0.1)' : 'transparent';
      }
      if (ring2Ref.current) {
        ring2Ref.current.style.transform = next ? 'scale(1.25)' : 'scale(1)';
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      if (Math.abs(mouseX - ringX) > 0.15 || Math.abs(mouseY - ringY) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        if (wrapperRef.current) wrapperRef.current.style.opacity = '1';
      }
      const target = e.target as HTMLElement | null;
      applyExpanded(Boolean(target?.closest('a, button, input, textarea, [data-cursor="expand"]')));
      scheduleTick();
    };

    const onLeave = () => {
      isVisible = false;
      if (wrapperRef.current) wrapperRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed inset-0 z-[150000] transition-opacity duration-300 opacity-0"
      aria-hidden="true"
    >
      <div
        ref={outerRef}
        className="fixed top-0 left-0 -ml-7 -mt-7 w-14 h-14 flex items-center justify-center will-change-transform"
      >
        <div
          ref={ring1Ref}
          className="shrink-0 w-10 h-10 rounded-full border border-[#f69f33]/75 transition-[transform,border-color,background-color] duration-200 flex items-center justify-center will-change-transform"
        >
          <div
            ref={ring2Ref}
            className="shrink-0 w-7 h-7 rounded-full border border-[#f69f33]/35 transition-transform duration-200 will-change-transform"
          />
        </div>
      </div>

      <div
        ref={innerRef}
        className="fixed top-0 left-0 -ml-[3px] -mt-[3px] will-change-transform"
      >
        <div className="w-[6px] h-[6px] bg-[#f2af71] rotate-45 shadow-[0_0_8px_#f69f33]" />
      </div>
    </div>
  );
}
