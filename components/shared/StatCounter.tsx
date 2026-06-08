"use client";

import React, { useState, useEffect, useRef } from "react";

interface StatCounterProps {
  target: number;
  suffix?: string;
  duration?: number; // in milliseconds
}

export const StatCounter: React.FC<StatCounterProps> = ({
  target,
  suffix = "",
  duration = 2000,
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const rate = Math.min(progress / duration, 1);
      
      // Easing function: easeOutCubic
      const easeRate = 1 - Math.pow(1 - rate, 3);
      
      setCount(Math.floor(easeRate * target));

      if (rate < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [hasAnimated, target, duration]);

  const isWordSuffix = /[a-zA-Z]/.test(suffix);

  return (
    <div ref={ref} className="font-display font-bold text-5xl md:text-6xl text-dark mb-2 lining-nums">
      {count}
      <span className={isWordSuffix ? "text-xl md:text-2xl text-gold font-sans font-semibold tracking-normal ml-1" : "text-gold"}>
        {suffix}
      </span>
    </div>
  );
};
