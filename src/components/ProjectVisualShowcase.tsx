interface ProjectVisualShowcaseProps {
  slug: string;
  variant?: 'hero' | 'overview' | 'flow' | 'system';
  className?: string;
}

interface ProjectBoardConfig {
  screens: [string, string, string];
  kind: 'mobile' | 'desktop';
}

const PROJECT_BOARDS: Record<string, ProjectBoardConfig> = {
  'fi-el-sekka': {
    screens: [
      '/assets/projects/fi-el-sekka/1.jpg',
      '/assets/projects/fi-el-sekka/2.jpg',
      '/assets/projects/fi-el-sekka/3.jpg',
    ],
    kind: 'mobile',
  },
  foubee: {
    screens: [
      '/assets/projects/foubee/1.jpg',
      '/assets/projects/foubee/2.jpg',
      '/assets/projects/foubee/3.jpg',
    ],
    kind: 'mobile',
  },
  foxus: {
    screens: [
      '/assets/projects/foxus/1.jpg',
      '/assets/projects/foxus/2.jpg',
      '/assets/projects/foxus/3.jpg',
    ],
    kind: 'mobile',
  },
  tamayyoz: {
    screens: [
      '/assets/projects/tamayyoz/1.jpg',
      '/projects/tamayyoz/2.jpg',
      '/projects/tamayyoz/3.jpg',
    ],
    kind: 'desktop',
  },
  'b2-souq': {
    screens: [
      '/assets/projects/b2-souq/1.jpg',
      '/projects/b2-souq/2.png',
      '/projects/b2-souq/3.png',
    ],
    kind: 'desktop',
  },
  'solutions-castle': {
    screens: [
      '/assets/projects/solutions-castle/1.jpg',
      '/assets/projects/solutions-castle/2.jpg',
      '/assets/projects/solutions-castle/1.jpg',
    ],
    kind: 'desktop',
  },
};

export function ProjectVisualShowcase({
  slug,
  variant = 'overview',
  className = '',
}: ProjectVisualShowcaseProps) {
  const cfg = PROJECT_BOARDS[slug] ?? PROJECT_BOARDS['fi-el-sekka'];

  return (
    <div className={`relative w-full flex items-center justify-center py-4 sm:py-6 ${className}`}>
      {cfg.kind === 'mobile' ? (
        variant === 'flow' ? (
          <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-10 w-full max-w-[600px]">
            <img
              src={cfg.screens[1]}
              alt={`${slug} screen 2`}
              loading="lazy"
              className="w-[45%] max-w-[245px] h-auto rounded-[28px] ring-1 ring-white/20 shadow-[0_32px_80px_rgba(0,0,0,0.85)] -translate-y-2"
            />
            <img
              src={cfg.screens[2]}
              alt={`${slug} screen 3`}
              loading="lazy"
              className="w-[45%] max-w-[245px] h-auto rounded-[28px] ring-1 ring-white/20 shadow-[0_32px_80px_rgba(0,0,0,0.85)] translate-y-3"
            />
          </div>
        ) : (
          <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-7 w-full max-w-[820px]">
            <img
              src={cfg.screens[0]}
              alt={`${slug} screen 1`}
              loading="lazy"
              className="w-[29%] max-w-[210px] h-auto rounded-[24px] ring-1 ring-white/20 shadow-[0_28px_70px_rgba(0,0,0,0.85)] translate-y-3 opacity-95"
            />
            <img
              src={cfg.screens[1]}
              alt={`${slug} screen 2`}
              loading="lazy"
              className="w-[33%] max-w-[240px] h-auto rounded-[26px] ring-1 ring-white/25 shadow-[0_34px_90px_rgba(0,0,0,0.9)] -translate-y-2 z-10"
            />
            <img
              src={cfg.screens[2]}
              alt={`${slug} screen 3`}
              loading="lazy"
              className="w-[29%] max-w-[210px] h-auto rounded-[24px] ring-1 ring-white/20 shadow-[0_28px_70px_rgba(0,0,0,0.85)] translate-y-3 opacity-95"
            />
          </div>
        )
      ) : variant === 'flow' ? (
        <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 w-full max-w-[860px]">
          <img
            src={cfg.screens[1]}
            alt={`${slug} web view 2`}
            loading="lazy"
            className="w-[48%] max-w-[400px] h-auto rounded-xl ring-1 ring-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.85)] -translate-y-1"
          />
          <img
            src={cfg.screens[2]}
            alt={`${slug} web view 3`}
            loading="lazy"
            className="w-[48%] max-w-[400px] h-auto rounded-xl ring-1 ring-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.85)] translate-y-2"
          />
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-[880px]">
          <img
            src={cfg.screens[0]}
            alt={`${slug} primary screen`}
            loading="lazy"
            className="w-full h-auto rounded-2xl ring-1 ring-white/20 shadow-[0_34px_90px_rgba(0,0,0,0.88)]"
          />
        </div>
      )}
    </div>
  );
}
