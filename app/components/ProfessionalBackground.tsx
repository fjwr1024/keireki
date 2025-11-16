'use client';

export function ProfessionalBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient mesh base */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-terracotta/5 via-transparent to-transparent blur-3xl"></div>
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-500/5 via-transparent to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-purple-500/5 via-transparent to-transparent blur-3xl"></div>
      </div>

      {/* Organic SVG shapes with terracotta accent */}
      <svg
        className="absolute w-full h-full opacity-30 dark:opacity-15"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="grad-terracotta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c7584a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#a84839" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="grad-neutral" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fafaf9" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f5f5f4" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Large terracotta accent blob */}
        <path
          d="M 150,180 C 200,130 320,150 380,220 C 440,290 410,390 340,430 C 270,470 150,440 110,360 C 70,280 100,230 150,180 Z"
          fill="url(#grad-terracotta)"
        />

        {/* Neutral blob - top right */}
        <ellipse
          cx="950"
          cy="180"
          rx="200"
          ry="160"
          fill="url(#grad-neutral)"
          opacity="0.5"
        />

        {/* Small terracotta accent */}
        <circle cx="280" cy="680" r="100" fill="#c7584a" opacity="0.08" />

        {/* Abstract curved lines */}
        <path
          d="M 0,350 Q 300,300 600,380 T 1200,400"
          stroke="#c7584a"
          strokeWidth="1.5"
          fill="none"
          opacity="0.15"
        />

        <path
          d="M 100,550 Q 450,500 800,570 T 1200,520"
          stroke="#d6d3d1"
          strokeWidth="1"
          fill="none"
          opacity="0.1"
        />

        {/* Scattered dots with terracotta accent */}
        <circle cx="650" cy="200" r="4" fill="#c7584a" opacity="0.3" />
        <circle cx="450" cy="480" r="3" fill="#a8a29e" opacity="0.25" />
        <circle cx="950" cy="620" r="5" fill="#c7584a" opacity="0.2" />
      </svg>

      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/30"></div>
    </div>
  );
}
