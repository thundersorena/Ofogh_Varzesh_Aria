import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/animations';
import { cn, prefersReducedMotion } from '../../lib/utils';
import { SafeImage } from './SafeImage';

interface LensImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Dual-layer architectural image reveal inspired by barrieautowreckers.ca:
 * desaturated base layer with an interactive radial full-color lens that blooms on pointer hover and scroll entry.
 */
export function LensImage({
  src,
  alt,
  className,
  wrapperClassName,
  loading = 'lazy',
}: LensImageProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || prefersReducedMotion()) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const state = { x: 60, y: 42, r: 0 };

    const updateVars = () => {
      frame.style.setProperty('--mx', `${state.x.toFixed(1)}%`);
      frame.style.setProperty('--my', `${state.y.toFixed(1)}%`);
      frame.style.setProperty('--lr', `${state.r.toFixed(1)}px`);
    };

    const ctx = gsap.context(() => {
      // Subtle scroll parallax on inner images
      const imgs = frame.querySelectorAll('img');
      if (imgs.length) {
        gsap.fromTo(
          imgs,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      // Brief entrance color sweep when entering viewport
      gsap
        .timeline({
          onUpdate: updateVars,
          scrollTrigger: {
            trigger: frame,
            start: 'top 76%',
            once: true,
          },
        })
        .to(state, { r: 220, duration: 1.0, ease: 'expo.out' })
        .to(state, { x: 35, y: 58, duration: 1.6, ease: 'sine.inOut' }, 0.15)
        .to(state, { r: isFinePointer ? 0 : 180, duration: 0.9, ease: 'power3.inOut' }, '>-0.1');
    }, frameRef);

    const onEnter = () => {
      if (!isFinePointer) return;
      gsap.to(state, {
        r: Math.max(frame.clientWidth * 0.55, 240),
        duration: 0.85,
        ease: 'expo.out',
        onUpdate: updateVars,
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      if (!isFinePointer) return;
      gsap.to(state, {
        r: 0,
        duration: 0.75,
        ease: 'power3.inOut',
        onUpdate: updateVars,
        overwrite: 'auto',
      });
    };

    const onMove = (e: PointerEvent) => {
      if (!isFinePointer) return;
      const rect = frame.getBoundingClientRect();
      gsap.to(state, {
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        duration: 0.5,
        ease: 'power3.out',
        onUpdate: updateVars,
      });
    };

    frame.addEventListener('pointerenter', onEnter);
    frame.addEventListener('pointerleave', onLeave);
    frame.addEventListener('pointermove', onMove, { passive: true });

    // Ensure ScrollTrigger refreshes correctly
    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      frame.removeEventListener('pointerenter', onEnter);
      frame.removeEventListener('pointerleave', onLeave);
      frame.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className={cn('lens-frame w-full h-full rounded-2xl bg-[#1A1A1A]', wrapperClassName)}
    >
      <SafeImage
        src={src}
        alt={alt}
        loading={loading}
        className={cn('lens-base w-full h-full object-cover', className)}
        wrapperClassName="w-full h-full"
      />
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading={loading}
        referrerPolicy="no-referrer"
        className={cn('lens-color', className)}
      />
    </div>
  );
}
