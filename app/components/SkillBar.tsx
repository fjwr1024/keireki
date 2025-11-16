'use client';

import { useEffect, useRef, useState } from 'react';

interface SkillBarProps {
  name: string;
  level: number; // 0-100
  years: string;
  color?: string;
}

export function SkillBar({ name, level, years, color = 'bg-terracotta' }: SkillBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 1500;
      const steps = 60;
      const stepValue = level / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += stepValue;
        if (current >= level) {
          setCurrentLevel(level);
          clearInterval(timer);
        } else {
          setCurrentLevel(current);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, level]);

  return (
    <div ref={ref} className="group">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{name}</span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{years}</span>
      </div>
      <div className="relative h-1.5 bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
        <div
          className={`absolute top-0 left-0 h-full ${color} transition-all duration-1500 ease-out`}
          style={{ width: `${currentLevel}%` }}
        >
          <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-white/30"></div>
        </div>
      </div>
      <div className="mt-1 text-xs text-zinc-400 dark:text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {Math.round(currentLevel)}%
      </div>
    </div>
  );
}
