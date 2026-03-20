/*
 * GOLDEN THORN — StatsSection
 * Design: Tropical Luxury Editorial
 * Displays live estate stats with animated counters
 */

import { siteStats } from "../lib/data";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useEffect, useRef, useState } from "react";

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const duration = 2000;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref}>{count.toLocaleString()}{suffix}</div>;
}

export default function StatsSection() {
  useScrollReveal();

  return (
    <section className="bg-[oklch(0.22_0.06_155)] py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[oklch(0.32_0.07_155)]">
          {siteStats.map((stat, i) => (
            <div key={stat.label} className={`text-center lg:px-8 gt-reveal gt-delay-${(i + 1) * 100}`}>
              <div className="font-serif font-bold text-4xl lg:text-5xl text-white mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.1em] uppercase text-[0.65rem] mb-1">
                {stat.label}
              </div>
              <div className="text-xs font-sans font-light text-white/60">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
