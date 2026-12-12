import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './utils';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const MOTION_EASE = 'expo.out';

/**
 * Batched scroll reveal + rotated index badge entrance + subtle image parallax
 */
export function animateSectionReveal(container: HTMLElement | null) {
  if (!container || prefersReducedMotion()) return undefined;

  const targets = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
  const badgeNums = Array.from(container.querySelectorAll<HTMLElement>('[data-badge-spin]'));
  const wordBlocks = Array.from(container.querySelectorAll<HTMLElement>('[data-words-reveal]'));

  const ctx = gsap.context(() => {
    if (targets.length) {
      gsap.set(targets, { opacity: 0, y: 26 });
      ScrollTrigger.batch(targets, {
        start: 'top 92%',
        once: true,
        interval: 0.06,
        batchMax: 6,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: MOTION_EASE,
            stagger: 0.07,
            overwrite: true,
            clearProps: 'transform,opacity',
          });
        },
      });
    }

    badgeNums.forEach((numEl) => {
      gsap.from(numEl, {
        rotate: -90,
        scale: 0.6,
        opacity: 0,
        duration: 0.85,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: numEl,
          start: 'top 94%',
          once: true,
        },
      });
    });

    wordBlocks.forEach((block) => {
      const words = block.querySelectorAll<HTMLElement>('[data-word]');
      if (!words.length) return;
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          duration: 0.45,
          ease: 'none',
          stagger: 0.045,
          scrollTrigger: {
            trigger: block,
            start: 'top 84%',
            once: true,
          },
        },
      );
    });
  }, container);

  return () => ctx.revert();
}

/**
 * Attach magnetic pointer pull to interactive CTA buttons on fine-pointer desktops
 */
export function attachMagneticPull(el: HTMLElement | null) {
  if (!el || prefersReducedMotion()) return undefined;
  if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
    return undefined;
  }

  const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });

  const onMove = (e: PointerEvent) => {
    const rect = el.getBoundingClientRect();
    xTo((e.clientX - (rect.left + rect.width / 2)) * 0.22);
    yTo((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const onLeave = () => {
    xTo(0);
    yTo(0);
  };

  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerleave', onLeave);

  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerleave', onLeave);
    gsap.set(el, { clearProps: 'x,y' });
  };
}
