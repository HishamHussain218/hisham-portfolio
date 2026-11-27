import { useLanguage } from '../context/LanguageContext';
import { DESIGNER_PROFILE } from '../data/portfolioData';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function BrandLogo({ size = 'md', showWordmark = true }: BrandLogoProps) {
  const { t } = useLanguage();
  const iconDim = size === 'lg' ? 44 : size === 'sm' ? 26 : 32;

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500 group-hover:rotate-12"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hh-amber-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffc369" />
            <stop offset="55%" stopColor="#f69f33" />
            <stop offset="100%" stopColor="#dd5e20" />
          </linearGradient>
        </defs>
        {/* Outer kinetic orbital ring */}
        <circle
          cx="24"
          cy="24"
          r="20"
          stroke="url(#hh-amber-grad)"
          strokeWidth="1.6"
          strokeDasharray="88 18"
          strokeLinecap="round"
        />
        {/* Inner tilted orbit */}
        <ellipse
          cx="24"
          cy="24"
          rx="14"
          ry="7.5"
          transform="rotate(-28 24 24)"
          stroke="#f2af71"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {/* Monogram H pillars + diagonal bridge */}
        <path
          d="M17.5 15V33M30.5 15V33M17.5 24H30.5"
          stroke="url(#hh-amber-grad)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Center diamond spark */}
        <rect
          x="22"
          y="22"
          width="4"
          height="4"
          transform="rotate(45 24 24)"
          fill="#ffc369"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col gap-1 leading-snug">
          <span className="font-tech text-[15px] tracking-[0.22em] font-semibold text-[#f2af71] uppercase">
            {t(DESIGNER_PROFILE.shortMark)}
          </span>
          <span className="text-[10px] tracking-[0.18em] text-[#8f8f8f] uppercase leading-none">
            UI / UX
          </span>
        </span>
      )}
    </span>
  );
}
