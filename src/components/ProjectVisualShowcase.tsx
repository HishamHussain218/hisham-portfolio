interface ProjectVisualShowcaseProps {
  slug: string;
  variant?: 'hero' | 'overview' | 'flow' | 'system';
  className?: string;
}

interface ProjectBoardConfig {
  boardSrc: string;
  screens: [string, string, string];
  kind: 'mobile' | 'desktop';
  accent: string;
  bgFrom: string;
  bgTo: string;
}

const PROJECT_BOARDS: Record<string, ProjectBoardConfig> = {
  'fi-el-sekka': {
    boardSrc: '/projects/fi-el-sekka.jpg',
    screens: ['/projects/fi-el-sekka/1.jpg', '/projects/fi-el-sekka/2.jpg', '/projects/fi-el-sekka/3.jpg'],
    kind: 'mobile',
    accent: '#d9f92b',
    bgFrom: '#141809',
    bgTo: '#08080a',
  },
  foubee: {
    boardSrc: '/projects/foubee.jpg',
    screens: ['/projects/foubee/1.jpg', '/projects/foubee/2.jpg', '/projects/foubee/3.jpg'],
    kind: 'mobile',
    accent: '#2563eb',
    bgFrom: '#0b1429',
    bgTo: '#07090f',
  },
  foxus: {
    boardSrc: '/projects/foxus.jpg',
    screens: ['/projects/foxus/1.jpg', '/projects/foxus/2.jpg', '/projects/foxus/3.jpg'],
    kind: 'mobile',
    accent: '#f97316',
    bgFrom: '#1c1008',
    bgTo: '#09080b',
  },
  tamayyoz: {
    boardSrc: '/projects/tamayyoz.jpg',
    screens: ['/projects/tamayyoz/1.jpg', '/projects/tamayyoz/2.jpg', '/projects/tamayyoz/3.jpg'],
    kind: 'desktop',
    accent: '#facc15',
    bgFrom: '#181509',
    bgTo: '#09080b',
  },
  'b2-souq': {
    boardSrc: '/projects/b2-souq.png',
    screens: ['/projects/b2-souq/1.png', '/projects/b2-souq/2.png', '/projects/b2-souq/3.png'],
    kind: 'desktop',
    accent: '#1d4ed8',
    bgFrom: '#0a1226',
    bgTo: '#07090e',
  },
};

export function ProjectVisualShowcase({
  slug,
  variant = 'overview',
  className = '',
}: ProjectVisualShowcaseProps) {
  const cfg = PROJECT_BOARDS[slug] ?? PROJECT_BOARDS['fi-el-sekka'];

  // In carousel & hero: display the user's crisp 3-screen image clearly framed on dark studio backdrop
  if (variant === 'hero' || variant === 'overview') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex items-center justify-center p-3 sm:p-5 md:p-6 ${className}`}
        style={{
          background: `radial-gradient(circle at 50% 45%, ${cfg.bgFrom} 0%, ${cfg.bgTo} 85%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full blur-[110px] opacity-20"
          style={{ backgroundColor: cfg.accent }}
        />
        <img
          src={cfg.boardSrc}
          alt={slug}
          loading="lazy"
          className="relative z-10 w-full h-full object-contain rounded-xl shadow-[0_24px_70px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Flow section in Case Study shows staggered cropped screens for variety
  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center p-4 sm:p-7 md:p-9 ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 45%, ${cfg.bgFrom} 0%, ${cfg.bgTo} 85%)`,
      }}
    >
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-[110px] opacity-20"
        style={{ backgroundColor: cfg.accent }}
      />

      {cfg.kind === 'mobile' ? (
        <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 w-full max-w-[560px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <img
            src={cfg.screens[1]}
            alt={`${slug} screen 2`}
            loading="lazy"
            className="w-[44%] max-w-[235px] h-auto rounded-[24px] ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.92)] -translate-y-2"
          />
          <img
            src={cfg.screens[2]}
            alt={`${slug} screen 3`}
            loading="lazy"
            className="w-[44%] max-w-[235px] h-auto rounded-[24px] ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.92)] translate-y-3"
          />
        </div>
      ) : (
        <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-6 w-full max-w-[820px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <img
            src={cfg.screens[1]}
            alt={`${slug} web view 2`}
            loading="lazy"
            className="w-[48%] max-w-[380px] h-auto rounded-xl ring-1 ring-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.92)] -translate-y-1"
          />
          <img
            src={cfg.screens[2]}
            alt={`${slug} web view 3`}
            loading="lazy"
            className="w-[48%] max-w-[380px] h-auto rounded-xl ring-1 ring-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.92)] translate-y-2"
          />
        </div>
      )}
    </div>
  );
}
