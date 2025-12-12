"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedCounters() {
  const countersRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState({
    accounts: 0,
    reach: 0,
    roas: 0,
    launches: 0,
  });

  useEffect(() => {
    if (hasAnimated || !countersRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(countersRef.current);

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      accounts: 85.7,
      reach: 47,
      roas: 3.2,
      launches: 0,
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        accounts: Math.round(targets.accounts * easeOut),
        reach: Math.round(targets.reach * easeOut),
        roas: Number((targets.roas * easeOut).toFixed(1)),
        launches: Math.round(targets.launches * easeOut),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, interval);
  };

  return (
    <div ref={countersRef} className="grid md:grid-cols-4 gap-8 text-center">
      <div className="glass-card dark:bg-white/10 bg-gray-100/80 dark:border-white/20 border-gray-300/50 light-glass light-glass light-glass p-8 rounded-lg">
        <div className="text-4xl font-bold text-accent mb-2">
          {counts.accounts}%
        </div>
        <p className="text-gray-600 dark:text-gray-300">
          success rate in the last 5 years
        </p>
      </div>
      <div className="glass-card dark:bg-white/10 bg-gray-100/80 dark:border-white/20 border-gray-300/50 light-glass light-glass light-glass p-8 rounded-lg">
        <div className="text-4xl font-bold text-accent mb-2">
          {counts.reach}%
        </div>
        <p className="text-gray-600 dark:text-gray-300">
          average increase in qualified reach (last 6 mo)
        </p>
      </div>
      <div className="glass-card dark:bg-white/10 bg-gray-100/80 dark:border-white/20 border-gray-300/50 light-glass light-glass light-glass p-8 rounded-lg">
        <div className="text-4xl font-bold text-accent mb-2">
          {counts.roas}×
        </div>
        <p className="text-gray-600 dark:text-gray-300">
          ROAS across paid campaigns
        </p>
      </div>
      <div className="glass-card dark:bg-white/10 bg-gray-100/80 dark:border-white/20 border-gray-300/50 light-glass light-glass light-glass p-8 rounded-lg">
        <div className="text-4xl font-bold text-accent mb-2">
          {counts.launches} missed
        </div>
        <p className="text-gray-600 dark:text-gray-300">
          launch days in 24 months
        </p>
      </div>
    </div>
  );
}
