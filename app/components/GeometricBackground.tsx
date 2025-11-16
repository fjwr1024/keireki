'use client';

interface GeometricBackgroundProps {
  variant?: 'blue' | 'purple' | 'emerald';
}

export function GeometricBackground({ variant = 'blue' }: GeometricBackgroundProps) {
  const getColors = () => {
    switch (variant) {
      case 'blue':
        return {
          primary: '#dbeafe',
          secondary: '#bfdbfe',
          tertiary: '#e0f2fe',
          accent: '#93c5fd',
        };
      case 'purple':
        return {
          primary: '#fae8ff',
          secondary: '#f3e8ff',
          tertiary: '#fce7f3',
          accent: '#e9d5ff',
        };
      case 'emerald':
        return {
          primary: '#d1fae5',
          secondary: '#a7f3d0',
          tertiary: '#ccfbf1',
          accent: '#6ee7b7',
        };
    }
  };

  const colors = getColors();

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 400 500"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Large rectangle - top left */}
        <rect
          x="20"
          y="40"
          width="160"
          height="200"
          fill={colors.primary}
          opacity="0.6"
        />

        {/* Medium square - top right */}
        <rect
          x="240"
          y="60"
          width="120"
          height="120"
          fill={colors.secondary}
          opacity="0.7"
        />

        {/* Small rectangle - middle left */}
        <rect
          x="60"
          y="280"
          width="100"
          height="140"
          fill={colors.tertiary}
          opacity="0.5"
        />

        {/* Medium rectangle - bottom right */}
        <rect
          x="200"
          y="320"
          width="140"
          height="120"
          fill={colors.accent}
          opacity="0.4"
        />

        {/* Accent square - middle */}
        <rect
          x="180"
          y="200"
          width="80"
          height="80"
          fill={colors.primary}
          opacity="0.8"
        />

        {/* Small accent - bottom left */}
        <rect
          x="30"
          y="440"
          width="60"
          height="40"
          fill={colors.secondary}
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
