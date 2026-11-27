interface ProjectVisualShowcaseProps {
  slug: string;
  variant?: 'hero' | 'overview' | 'flow' | 'system';
  className?: string;
}

interface ProjectBoardConfig {
  screens: [string, string, string];
  kind: 'mobile' | 'desktop';
  accent: string;
  bgFrom: string;
  bgTo: string;
}

const PROJECT_BOARDS: Record<string, ProjectBoardConfig> = {
  'fi-el-sekka': {
    screens: [
      '/assets/projects/fi-el-sekka/1.png',
      '/assets/projects/fi-el-sekka/2.png',
      '/assets/projects/fi-el-sekka/3.png',
    ],
    kind: 'mobile',
    accent: '#d9f92b',
    bgFrom: '#14190c',
    bgTo: '#060708',
  },
  foubee: {
    screens: [
      '/assets/projects/foubee/1.png',
      '/assets/projects/foubee/2.png',
      '/assets/projects/foubee/3.png',
    ],
    kind: 'mobile',
    accent: '#2563eb',
    bgFrom: '#0b162e',
    bgTo: '#060810',
  },
  foxus: {
    screens: [
      '/assets/projects/foxus/1.png',
      '/assets/projects/foxus/2.png',
      '/assets/projects/foxus/3.png',
    ],
    kind: 'mobile',
    accent: '#f97316',
    bgFrom: '#211108',
    bgTo: '#08070a',
  },
  tamayyoz: {
    screens: [
      '/assets/projects/tamayyoz/1.png',
      '/projects/tamayyoz/2.jpg',
      '/projects/tamayyoz/3.jpg',
    ],
    kind: 'desktop',
    accent: '#facc15',
    bgFrom: '#1c1809',
    bgTo: '#070709',
  },
  'b2-souq': {
    screens: [
      '/assets/projects/b2-souq/1.png',
      '/projects/b2-souq/2.png',
      '/projects/b2-souq/3.png',
    ],
    kind: 'desktop',
    accent: '#1d4ed8',
    bgFrom: '#0a142c',
    bgTo: '#06080e',
  },
};

export function ProjectVisualShowcase({
  slug,
  variant = 'overview',
  className = '',
}: ProjectVisualShowcaseProps) {
  const cfg = PROJECT_BOARDS[slug] ?? PROJECT_BOARDS['fi-el-sekka'];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl flex items-center justify-center p-6 sm:p-10 md:p-14 ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 45%, ${cfg.bgFrom} 0%, ${cfg.bgTo} 85%)`,
      }}
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full blur-[120px] opacity-25"
        style={{ backgroundColor: cfg.accent }}
      />

      {cfg.kind === 'mobile' ? (
        variant === 'flow' ? (
          <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-10 w-full max-w-[600px]">
            <img
              src={cfg.screens[1]}
              alt={`${slug} screen 2`}
              loading="lazy"
              className="w-[45%] max-w-[245px] h-auto rounded-[28px] ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.9)] -translate-y-2"
            />
            <img
              src={cfg.screens[2]}
              alt={`${slug} screen 3`}
              loading="lazy"
              className="w-[45%] max-w-[245px] h-auto rounded-[28px] ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.9)] translate-y-3"
            />
          </div>
        ) : (
          <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-7 w-full max-w-[820px]">
            <img
              src={cfg.screens[0]}
              alt={`${slug} screen 1`}
              loading="lazy"
              className="w-[29%] max-w-[210px] h-auto rounded-[24px] ring-1 ring-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.9)] translate-y-3 opacity-95"
            />
            <img
              src={cfg.screens[1]}
              alt={`${slug} screen 2`}
              loading="lazy"
              className="w-[33%] max-w-[240px] h-auto rounded-[26px] ring-1 ring-white/20 shadow-[0_34px_90px_rgba(0,0,0,0.95)] -translate-y-2 z-10"
            />
            <img
              src={cfg.screens[2]}
              alt={`${slug} screen 3`}
              loading="lazy"
              className="w-[29%] max-w-[210px] h-auto rounded-[24px] ring-1 ring-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.9)] translate-y-3 opacity-95"
            />
          </div>
        )
      ) : variant === 'flow' ? (
        <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 w-full max-w-[860px]">
          <img
            src={cfg.screens[1]}
            alt={`${slug} web view 2`}
            loading="lazy"
            className="w-[48%] max-w-[400px] h-auto rounded-xl ring-1 ring-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.9)] -translate-y-1"
          />
          <img
            src={cfg.screens[2]}
            alt={`${slug} web view 3`}
            loading="lazy"
            className="w-[48%] max-w-[400px] h-auto rounded-xl ring-1 ring-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.9)] translate-y-2"
          />
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-[880px]">
          <img
            src={cfg.screens[0]}
            alt={`${slug} primary screen`}
            loading="lazy"
            className="w-full h-auto rounded-2xl ring-1 ring-white/15 shadow-[0_34px_90px_rgba(0,0,0,0.92)]"
          />
        </div>
      )}
    </div>
  );
}
