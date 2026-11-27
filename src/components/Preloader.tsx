import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

export function Preloader() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 850);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1350);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[200000] bg-black flex flex-col items-center justify-center transition-opacity duration-500 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center gap-5">
        <div className="scale-125 animate-pulse">
          <BrandLogo size="lg" />
        </div>
        <div className="w-32 h-[1px] bg-white/10 overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#f69f33] to-transparent animate-[pulse_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
