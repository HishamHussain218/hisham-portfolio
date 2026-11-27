interface ProjectVisualShowcaseProps {
  slug: string;
  variant?: 'hero' | 'overview' | 'flow' | 'system';
  className?: string;
}

interface ProjectBoardConfig {
  boardSrc: string;
  screens: [string, string, string];
  kind: 'mobile' | 'desktop';
}

const PROJECT_BOARDS: Record<string, ProjectBoardConfig> = {
  'fi-el-sekka': {
    boardSrc: '/projects/fi-el-sekka.jpg',
    screens: ['/projects/fi-el-sekka/1.jpg', '/projects/fi-el-sekka/2.jpg', '/projects/fi-el-sekka/3.jpg'],
    kind: 'mobile',
  },
  foubee: {
    boardSrc: '/projects/foubee.jpg',
    screens: ['/projects/foubee/1.jpg', '/projects/foubee/2.jpg', '/projects/foubee/3.jpg'],
    kind: 'mobile',
  },
  foxus: {
    boardSrc: '/projects/foxus.jpg',
    screens: ['/projects/foxus/1.jpg', '/projects/foxus/2.jpg', '/projects/foxus/3.jpg'],
    kind: 'mobile',
  },
  tamayyoz: {
    boardSrc: '/projects/tamayyoz.jpg',
    screens: ['/projects/tamayyoz/1.jpg', '/projects/tamayyoz/2.jpg', '/projects/tamayyoz/3.jpg'],
    kind: 'desktop',
  },
  'b2-souq': {
    boardSrc: '/projects/b2-souq.png',
    screens: ['/projects/b2-souq/1.png', '/projects/b2-souq/2.png', '/projects/b2-souq/3.png'],
    kind: 'desktop',
  },
};

export function ProjectVisualShowcase({
  slug,
  variant = 'overview',
  className = '',
}: ProjectVisualShowcaseProps) {
  const cfg = PROJECT_BOARDS[slug] ?? PROJECT_BOARDS['fi-el-sekka'];

  // Clean, direct presentation of the 3-screen image with no heavy black box behind it
  if (variant === 'hero' || variant === 'overview') {
    return (
      <div className={`relative w-full overflow-hidden rounded-xl ${className}`}>
        <img
          src={cfg.boardSrc}
          alt={slug}
          loading="lazy"
          className="w-full h-auto block rounded-xl transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Flow section in Case Study: clean floating cropped screens without a heavy box
  return (
    <div className={`relative w-full flex items-center justify-center py-4 ${className}`}>
      {cfg.kind === 'mobile' ? (
        <div className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 w-full max-w-[560px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <img
            src={cfg.screens[1]}
            alt={`${slug} screen 2`}
            loading="lazy"
            className="w-[44%] max-w-[235px] h-auto rounded-[24px] shadow-[0_24px_60px_rgba(0,0,0,0.7)] -translate-y-2"
          />
          <img
            src={cfg.screens[2]}
            alt={`${slug} screen 3`}
            loading="lazy"
            className="w-[44%] max-w-[235px] h-auto rounded-[24px] shadow-[0_24px_60px_rgba(0,0,0,0.7)] translate-y-3"
          />
        </div>
      ) : (
        <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-6 w-full max-w-[820px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <img
            src={cfg.screens[1]}
            alt={`${slug} web view 2`}
            loading="lazy"
            className="w-[48%] max-w-[380px] h-auto rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.7)] -translate-y-1"
          />
          <img
            src={cfg.screens[2]}
            alt={`${slug} web view 3`}
            loading="lazy"
            className="w-[48%] max-w-[380px] h-auto rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.7)] translate-y-2"
          />
        </div>
      )}
    </div>
  );
}
