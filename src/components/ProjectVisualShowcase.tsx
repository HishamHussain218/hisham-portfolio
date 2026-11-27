interface ProjectVisualShowcaseProps {
  slug: string;
  variant?: 'hero' | 'overview' | 'flow' | 'system';
  className?: string;
}

interface ProjectScreensConfig {
  kind: 'mobile' | 'desktop';
  mockupHero?: string;
  screens: [string, string, string];
  accent: string;
  secondary: string;
  bgFrom: string;
  bgTo: string;
}

const PROJECT_SCREENS: Record<string, ProjectScreensConfig> = {
  foubee: {
    kind: 'mobile',
    mockupHero: '/projects/foubee-mockup.jpg',
    screens: ['/projects/foubee/1.jpg', '/projects/foubee/2.jpg', '/projects/foubee/3.jpg'],
    accent: '#2563eb',
    secondary: '#f97316',
    bgFrom: '#0b1429',
    bgTo: '#07090f',
  },
  foxus: {
    kind: 'mobile',
    screens: ['/projects/foxus/1.jpg', '/projects/foxus/2.jpg', '/projects/foxus/3.jpg'],
    accent: '#f97316',
    secondary: '#3b82f6',
    bgFrom: '#1c1008',
    bgTo: '#09080b',
  },
  'fi-el-sekka': {
    kind: 'mobile',
    screens: [
      '/projects/fi-el-sekka/1.jpg',
      '/projects/fi-el-sekka/2.jpg',
      '/projects/fi-el-sekka/3.jpg',
    ],
    accent: '#d9f92b',
    secondary: '#f69f33',
    bgFrom: '#141809',
    bgTo: '#08080a',
  },
  'b2-souq': {
    kind: 'desktop',
    mockupHero: '/projects/b2-souq-mockup.jpg',
    screens: ['/projects/b2-souq/1.png', '/projects/b2-souq/2.png', '/projects/b2-souq/3.png'],
    accent: '#1d4ed8',
    secondary: '#facc15',
    bgFrom: '#0a1226',
    bgTo: '#07090e',
  },
  tamayyoz: {
    kind: 'desktop',
    mockupHero: '/projects/tamayyoz-mockup.jpg',
    screens: ['/projects/tamayyoz/1.jpg', '/projects/tamayyoz/2.jpg', '/projects/tamayyoz/3.jpg'],
    accent: '#facc15',
    secondary: '#f69f33',
    bgFrom: '#181509',
    bgTo: '#09080b',
  },
};

export function ProjectVisualShowcase({
  slug,
  variant = 'overview',
  className = '',
}: ProjectVisualShowcaseProps) {
  const cfg = PROJECT_SCREENS[slug] ?? PROJECT_SCREENS.foubee;
  const isCarousel = variant === 'hero';

  // Use the photorealistic studio mockup render whenever available for hero/overview
  if (cfg.mockupHero && variant !== 'flow') {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#08070b] ${className}`}>
        <img
          src={cfg.mockupHero}
          alt={slug}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {isCarousel && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, rgba(10,9,13,0.38) 0%, rgba(10,9,13,0.12) 60%, rgba(10,9,13,0.45) 100%)',
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center p-4 sm:p-7 md:p-9 ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 45%, ${cfg.bgFrom} 0%, ${cfg.bgTo} 82%)`,
      }}
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full blur-[110px] opacity-25"
        style={{ backgroundColor: cfg.accent }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-[110px] opacity-20"
        style={{ backgroundColor: cfg.secondary }}
      />

      {cfg.kind === 'mobile' ? (
        variant === 'flow' ? (
          <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 w-full max-w-[540px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <img
              src={cfg.screens[1]}
              alt={`${slug} screen 2`}
              loading="lazy"
              className="w-[44%] max-w-[225px] h-auto rounded-[24px] ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.92)] -translate-y-2"
            />
            <img
              src={cfg.screens[2]}
              alt={`${slug} screen 3`}
              loading="lazy"
              className="w-[44%] max-w-[225px] h-auto rounded-[24px] ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.92)] translate-y-3"
            />
          </div>
        ) : (
          <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-[740px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <img
              src={cfg.screens[2]}
              alt={`${slug} screen 3`}
              loading="lazy"
              className="w-[29%] max-w-[190px] h-auto rounded-[22px] ring-1 ring-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.9)] translate-y-3 opacity-95"
            />
            <img
              src={cfg.screens[0]}
              alt={`${slug} screen 1`}
              loading="lazy"
              className="w-[33%] max-w-[215px] h-auto rounded-[24px] ring-1 ring-white/20 shadow-[0_34px_90px_rgba(0,0,0,0.95)] -translate-y-2 z-10"
            />
            <img
              src={cfg.screens[1]}
              alt={`${slug} screen 2`}
              loading="lazy"
              className="w-[29%] max-w-[190px] h-auto rounded-[22px] ring-1 ring-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.9)] translate-y-3 opacity-95"
            />
          </div>
        )
      ) : (
        <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-6 w-full max-w-[760px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <img
            src={cfg.screens[1]}
            alt={`${slug} web view 2`}
            loading="lazy"
            className="w-[48%] max-w-[360px] h-auto rounded-xl ring-1 ring-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.92)] -translate-y-1"
          />
          <img
            src={cfg.screens[2]}
            alt={`${slug} web view 3`}
            loading="lazy"
            className="w-[48%] max-w-[360px] h-auto rounded-xl ring-1 ring-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.92)] translate-y-2"
          />
        </div>
      )}

      {isCarousel && (
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'radial-gradient(circle at center, rgba(10,9,13,0.44) 0%, rgba(10,9,13,0.16) 65%, rgba(10,9,13,0.5) 100%)',
          }}
        />
      )}
    </div>
  );
}
