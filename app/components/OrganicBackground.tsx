'use client';

interface OrganicBackgroundProps {
  variant?: 'blob' | 'waves' | 'circles' | 'abstract';
  className?: string;
}

export function OrganicBackground({ variant = 'blob', className = '' }: OrganicBackgroundProps) {
  if (variant === 'blob') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1200 800"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#f5f5f4', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#e7e5e4', stopOpacity: 0.4 }} />
            </linearGradient>
          </defs>
          <path
            d="M 0,400 C 0,400 200,350 400,380 C 600,410 800,320 1000,360 C 1200,400 1200,800 1200,800 L 0,800 Z"
            fill="url(#grad1)"
            opacity="0.3"
          />
          <circle cx="150" cy="150" r="120" fill="#fafaf9" opacity="0.2" />
          <circle cx="1000" cy="600" r="180" fill="#f5f5f4" opacity="0.15" />
        </svg>
      </div>
    );
  }

  if (variant === 'waves') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1200 800"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M 0,200 Q 300,150 600,200 T 1200,200 L 1200,800 L 0,800 Z"
            fill="#fafaf9"
            opacity="0.3"
          />
          <path
            d="M 0,350 Q 400,300 800,350 T 1200,350 L 1200,800 L 0,800 Z"
            fill="#f5f5f4"
            opacity="0.2"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'circles') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1200 800"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="100" cy="100" r="200" fill="#fafaf9" opacity="0.15" />
          <circle cx="900" cy="200" r="150" fill="#f5f5f4" opacity="0.2" />
          <circle cx="1100" cy="650" r="250" fill="#e7e5e4" opacity="0.1" />
          <circle cx="300" cy="700" r="180" fill="#fafaf9" opacity="0.12" />
        </svg>
      </div>
    );
  }

  // abstract variant - like morning ritual
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        className="absolute w-full h-full"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="noise">
            <feTurbulence baseFrequency="0.6,0.8" numOctaves="4" seed="2" />
            <feColorMatrix values="0 0 0 0 0, 0 0 0 0 0, 0 0 0 0 0, 0 0 0 0.05 0" />
          </filter>
        </defs>

        {/* Organic blob shapes */}
        <path
          d="M 200,150 C 250,100 350,120 400,180 C 450,240 420,320 360,350 C 300,380 200,360 160,300 C 120,240 150,200 200,150 Z"
          fill="#fafaf9"
          opacity="0.4"
        />

        <path
          d="M 850,250 C 920,200 1050,230 1100,310 C 1150,390 1120,500 1040,540 C 960,580 840,550 790,470 C 740,390 780,300 850,250 Z"
          fill="#f5f5f4"
          opacity="0.3"
        />

        <path
          d="M 300,550 C 380,510 500,540 550,620 C 600,700 560,780 480,800 C 400,820 280,790 240,710 C 200,630 220,590 300,550 Z"
          fill="#e7e5e4"
          opacity="0.25"
        />

        {/* Abstract curved lines */}
        <path
          d="M 0,300 Q 200,250 400,320 T 800,300 T 1200,350"
          stroke="#d6d3d1"
          strokeWidth="2"
          fill="none"
          opacity="0.2"
        />

        <path
          d="M 100,500 Q 350,450 600,520 T 1100,480"
          stroke="#e7e5e4"
          strokeWidth="1.5"
          fill="none"
          opacity="0.15"
        />

        {/* Small scattered circles */}
        <circle cx="650" cy="180" r="30" fill="#fafaf9" opacity="0.2" />
        <circle cx="450" cy="450" r="20" fill="#f5f5f4" opacity="0.25" />
        <circle cx="950" cy="600" r="40" fill="#e7e5e4" opacity="0.18" />

        {/* Texture overlay */}
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
