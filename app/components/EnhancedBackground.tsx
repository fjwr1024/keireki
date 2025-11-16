'use client';

export function EnhancedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-50 via-stone-50 to-neutral-50 dark:from-zinc-950 dark:via-neutral-950 dark:to-stone-950"></div>

      {/* Organic SVG shapes */}
      <svg
        className="absolute w-full h-full opacity-40 dark:opacity-20"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="grad-light-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fafaf9" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f5f5f4" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="grad-light-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e7e5e4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#d6d3d1" stopOpacity="0.2" />
          </linearGradient>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
          </filter>
        </defs>

        {/* Large organic blob - top left */}
        <path
          d="M 100,200 C 150,120 280,140 360,220 C 440,300 420,420 340,480 C 260,540 120,500 80,400 C 40,300 50,280 100,200 Z"
          fill="url(#grad-light-1)"
          filter="url(#goo)"
        />

        {/* Medium blob - top right */}
        <ellipse
          cx="900"
          cy="200"
          rx="180"
          ry="150"
          fill="url(#grad-light-2)"
          opacity="0.6"
        />

        {/* Small blob - bottom left */}
        <circle cx="250" cy="650" r="120" fill="#fafaf9" opacity="0.3" />

        {/* Large blob - bottom right */}
        <path
          d="M 850,500 C 920,450 1050,480 1100,560 C 1150,640 1120,720 1040,760 C 960,800 840,770 790,690 C 740,610 780,550 850,500 Z"
          fill="url(#grad-light-1)"
          opacity="0.4"
        />

        {/* Curved decorative lines */}
        <path
          d="M 0,350 Q 300,300 600,380 T 1200,400"
          stroke="#d6d3d1"
          strokeWidth="1"
          fill="none"
          opacity="0.2"
        />

        <path
          d="M 100,550 Q 450,500 800,570 T 1200,520"
          stroke="#e7e5e4"
          strokeWidth="1"
          fill="none"
          opacity="0.15"
        />

        {/* Small accent dots */}
        <circle cx="500" cy="150" r="8" fill="#a8a29e" opacity="0.3" />
        <circle cx="750" cy="450" r="6" fill="#a8a29e" opacity="0.25" />
        <circle cx="950" cy="650" r="10" fill="#a8a29e" opacity="0.2" />
      </svg>

      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-zinc-50/50 dark:to-zinc-950/50"></div>
    </div>
  );
}
