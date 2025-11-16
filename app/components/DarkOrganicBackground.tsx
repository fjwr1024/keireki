'use client';

interface DarkOrganicBackgroundProps {
  variant?: 'blob' | 'waves' | 'circles' | 'abstract';
  className?: string;
}

export function DarkOrganicBackground({ variant = 'abstract', className = '' }: DarkOrganicBackgroundProps) {
  if (variant === 'abstract') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1200 800"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <filter id="noise-dark">
              <feTurbulence baseFrequency="0.6,0.8" numOctaves="4" seed="2" />
              <feColorMatrix values="0 0 0 0 0, 0 0 0 0 0, 0 0 0 0 0, 0 0 0 0.03 0" />
            </filter>
          </defs>

          {/* Organic blob shapes for dark mode */}
          <path
            d="M 200,150 C 250,100 350,120 400,180 C 450,240 420,320 360,350 C 300,380 200,360 160,300 C 120,240 150,200 200,150 Z"
            fill="#1c1917"
            opacity="0.5"
          />

          <path
            d="M 850,250 C 920,200 1050,230 1100,310 C 1150,390 1120,500 1040,540 C 960,580 840,550 790,470 C 740,390 780,300 850,250 Z"
            fill="#27241d"
            opacity="0.4"
          />

          <path
            d="M 300,550 C 380,510 500,540 550,620 C 600,700 560,780 480,800 C 400,820 280,790 240,710 C 200,630 220,590 300,550 Z"
            fill="#292524"
            opacity="0.35"
          />

          {/* Abstract curved lines */}
          <path
            d="M 0,300 Q 200,250 400,320 T 800,300 T 1200,350"
            stroke="#44403c"
            strokeWidth="2"
            fill="none"
            opacity="0.25"
          />

          <path
            d="M 100,500 Q 350,450 600,520 T 1100,480"
            stroke="#3f3f46"
            strokeWidth="1.5"
            fill="none"
            opacity="0.2"
          />

          {/* Small scattered circles */}
          <circle cx="650" cy="180" r="30" fill="#1c1917" opacity="0.3" />
          <circle cx="450" cy="450" r="20" fill="#27241d" opacity="0.35" />
          <circle cx="950" cy="600" r="40" fill="#292524" opacity="0.28" />

          {/* Texture overlay */}
          <rect width="100%" height="100%" filter="url(#noise-dark)" />
        </svg>
      </div>
    );
  }

  return null;
}
