import { useEffect, RefObject } from 'react';
import { animateSectionReveal, attachMagneticPull } from '../lib/animations';

export function useGSAPReveal(containerRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const cleanup = animateSectionReveal(containerRef.current);
    return () => {
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function useMagneticButton(buttonRef: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;
    return attachMagneticPull(buttonRef.current);
  }, [buttonRef, enabled]);
}
