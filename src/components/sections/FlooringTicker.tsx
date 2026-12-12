import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { FLOORING_CATEGORIES } from '../../data/categories';
import { cn, prefersReducedMotion } from '../../lib/utils';

export function FlooringTicker() {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const items = FLOORING_CATEGORIES.map((c) => c.name);

  return (
    <div
      ref={wrapRef}
      className={cn(
        'ticker-wrap relative bg-[#1A1A1A] text-white border-y border-white/10 overflow-hidden select-none',
        (paused || !inView) && 'is-paused',
      )}
      aria-label="فهرست راهکارهای کفپوش"
    >
      <div className="ticker-track">
        {[0, 1].map((dupIndex) => (
          <ul
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex flex-none items-center list-none m-0 p-0"
          >
            {items.map((label) => (
              <li
                key={`${dupIndex}-${label}`}
                className="inline-flex items-center gap-5 py-4 pl-6 sm:py-5 sm:pl-9 text-base sm:text-xl font-semibold whitespace-nowrap text-white/90"
              >
                <span
                  className="inline-block h-2 w-2 border-[1.5px] border-[#F58220] rotate-45 shrink-0"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? 'پخش نوار متحرک' : 'توقف نوار متحرک'}
        className="absolute top-1/2 -translate-y-1/2 left-3 z-10 h-11 w-11 rounded-full bg-[#101010]/90 border border-white/15 text-white hover:border-[#F58220] hover:text-[#F58220] inline-flex items-center justify-center transition-colors cursor-pointer"
      >
        {paused ? (
          <Play className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Pause className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
