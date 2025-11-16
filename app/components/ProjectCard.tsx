'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Metric {
  value: string;
  label: string;
}

interface ProjectCardProps {
  year: string;
  role: string;
  title: string;
  description: string;
  achievements: string[];
  tags: string[];
  imagePosition?: 'left' | 'right';
  gradientFrom?: string;
  gradientTo?: string;
  imageSrc?: string;
  metrics?: Metric[];
  backgroundVariant?: 'blue' | 'purple' | 'emerald';
}

export function ProjectCard({
  year,
  role,
  title,
  description,
  achievements,
  tags,
  imagePosition = 'right',
  gradientFrom = 'from-zinc-100',
  gradientTo = 'to-zinc-50',
  imageSrc,
  metrics,
  backgroundVariant = 'blue',
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle glow effect on hover */}
      <div className={`absolute -inset-4 bg-gradient-to-r from-terracotta/0 via-terracotta/5 to-terracotta/0 rounded-3xl blur-2xl transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
      <div className={`lg:col-span-7 ${imagePosition === 'left' ? 'order-2' : 'order-2 lg:order-1'} relative z-10`}>
        <div className="sticky top-8 space-y-6">
          <div className="space-y-2">
            <p className="text-sm tracking-widest uppercase text-zinc-500 dark:text-zinc-400 transition-all duration-300 group-hover:text-terracotta group-hover:tracking-[0.25em]">
              {year} · {role}
            </p>
            <h3 className="text-3xl md:text-4xl font-light tracking-tight transition-all duration-500 group-hover:text-terracotta dark:group-hover:text-terracotta-light group-hover:translate-x-2">
              {title}
            </h3>
          </div>

          <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            {description}
          </p>

          <div className="space-y-4">
            <h4 className="text-sm tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
              Key Achievements
            </h4>
            <ul className="space-y-3">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 flex-shrink-0"></span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>

          {metrics && metrics.length > 0 && (
            <div className="space-y-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <span
                  className="text-xs tracking-[0.3em] uppercase text-zinc-500 dark:text-zinc-400"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  IMPACT
                </span>
                <div className="space-y-4 flex-1">
                  {metrics.map((metric, index) => (
                    <div key={index} className="flex items-baseline gap-3">
                      <span className="text-3xl font-light text-terracotta font-serif">
                        {metric.value}
                      </span>
                      <span className="text-sm text-zinc-700 dark:text-zinc-300">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-4">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-200 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={`lg:col-span-5 ${imagePosition === 'left' ? 'order-1' : 'order-1 lg:order-2'} relative z-10`}>
        <div
          className={`aspect-[4/5] bg-zinc-50 dark:bg-zinc-900 transition-all duration-700 ease-out relative overflow-hidden border border-zinc-200 dark:border-zinc-800 ${
            isHovered ? 'scale-[1.02] shadow-2xl shadow-terracotta/10 dark:shadow-terracotta/20 border-terracotta/30' : 'scale-100 shadow-lg dark:shadow-2xl'
          }`}
        >
          {/* Project Image */}
          {imageSrc && (
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <div className="relative w-full h-full">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  className="object-contain drop-shadow-2xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  style={{
                    filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))',
                  }}
                />
              </div>
            </div>
          )}

          {/* Hover gradient overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 dark:from-zinc-900/0 dark:to-zinc-900/30 transition-opacity duration-700 z-20 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          ></div>
        </div>
      </div>
    </article>
  );
}
