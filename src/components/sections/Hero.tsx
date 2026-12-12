import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { gsap } from '../../lib/animations';
import { prefersReducedMotion } from '../../lib/utils';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const container = heroRef.current;
    const frame = frameRef.current;
    const media = mediaRef.current;
    const title = titleRef.current;
    if (!container || !frame || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const gutter = Math.min(Math.max(window.innerWidth * 0.03, 16), 40);
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      // 1. Framed clip-path inset entrance (matching barrieautowreckers.ca hhero__frame)
      tl.fromTo(
        frame,
        {
          '--cx': `${Math.round(gutter + window.innerWidth * 0.05)}px`,
          '--ct': `${Math.round(frame.offsetHeight * 0.05)}px`,
        },
        {
          '--cx': `${gutter}px`,
          '--ct': '0px',
          duration: 1.5,
        },
        0,
      );

      if (media) {
        tl.from(media, { scale: 1.14, duration: 2.0 }, 0);
      }

      tl.from(
        '[data-hero-meta]',
        { opacity: 0, y: -12, duration: 0.9, stagger: 0.08, clearProps: 'transform,opacity' },
        0.45,
      );

      tl.from(
        '[data-hero-line]',
        { yPercent: 105, opacity: 0, duration: 1.15, stagger: 0.1, clearProps: 'transform,opacity' },
        0.25,
      );

      tl.from(
        '[data-hero-below]',
        { opacity: 0, y: 24, duration: 1.0, stagger: 0.09, clearProps: 'transform,opacity' },
        0.6,
      );

      // 2. Scroll scrub: inset frame smoothly expands to full-bleed (--k: 1 -> 0)
      gsap.fromTo(
        frame,
        { '--k': 1 },
        {
          '--k': 0,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top top+=72',
            end: () => `+=${Math.round(window.innerHeight * 0.45)}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        },
      );

      // 3. Subtle scroll parallax inside frame
      if (media) {
        gsap.to(media, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    // 4. Cursor-reactive metallic sheen highlight on hero headline
    let rafId = 0;
    let sheenSweepTween: gsap.core.Tween | null = null;
    if (title && window.matchMedia('(pointer: fine)').matches) {
      const current = { x: 58, y: 45 };
      const target = { x: 58, y: 45 };

      const applySheen = () => {
        title.style.setProperty('--hx', `${current.x.toFixed(1)}%`);
        title.style.setProperty('--hy', `${current.y.toFixed(1)}%`);
      };

      const step = () => {
        rafId = 0;
        current.x += (target.x - current.x) * 0.12;
        current.y += (target.y - current.y) * 0.12;
        applySheen();
        if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.25) {
          rafId = requestAnimationFrame(step);
        }
      };

      // Initial subtle light sweep across the headline
      const sweep = { x: -20 };
      sheenSweepTween = gsap.to(sweep, {
        x: 115,
        duration: 1.8,
        delay: 1.1,
        ease: 'power2.inOut',
        onUpdate: () => {
          current.x = sweep.x;
          applySheen();
        },
        onComplete: () => {
          sheenSweepTween = null;
          rafId = requestAnimationFrame(step);
        },
      });

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        if (sheenSweepTween) {
          sheenSweepTween.kill();
          sheenSweepTween = null;
        }
        const rect = title.getBoundingClientRect();
        target.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
        target.y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
        if (!rafId) rafId = requestAnimationFrame(step);
      };

      const onPointerLeave = () => {
        target.x = 58;
        target.y = 45;
        if (!rafId) rafId = requestAnimationFrame(step);
      };

      frame.addEventListener('pointermove', onPointerMove, { passive: true });
      frame.addEventListener('pointerleave', onPointerLeave, { passive: true });

      return () => {
        ctx.revert();
        cancelAnimationFrame(rafId);
        sheenSweepTween?.kill();
        frame.removeEventListener('pointermove', onPointerMove);
        frame.removeEventListener('pointerleave', onPointerLeave);
      };
    }

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      sheenSweepTween?.kill();
    };
  }, []);

  return (
    <section ref={heroRef} className="bg-[#101010] text-white pt-20 lg:pt-24 pb-12 lg:pb-16">
      {/* Framed Architectural Visual Stage that expands full-bleed on scroll */}
      <div
        ref={frameRef}
        className="hhero-frame relative w-full h-[68svh] min-h-[460px] max-h-[760px] bg-[#1A1A1A] overflow-hidden"
      >
        <div ref={mediaRef} className="absolute inset-0 will-change-transform">
          <SafeImage
            src="/src/assets/images/hero_sports_arena_1797060585103.jpg"
            alt="نمای معماری سالن ورزشی مجهز به کفپوش تخصصی افق ورزش آریا"
            loading="eager"
            className="w-full h-full object-cover"
            wrapperClassName="w-full h-full"
          />
        </div>

        {/* Measured contrast scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/92 via-[#0A0A0A]/35 to-[#0A0A0A]/55"
          aria-hidden="true"
        />

        {/* Top Frame Meta (clean unboxed text) */}
        <div className="relative z-10 h-full flex flex-col justify-between px-6 sm:px-10 lg:px-14 py-7 sm:py-10 max-w-[1320px] mx-auto">
          <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-white/80">
            <div data-hero-meta className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-2 w-2 border-[1.5px] border-[#F58220] rotate-45"
                aria-hidden="true"
              />
              <span>افق ورزش آریا · راهکارهای مهندسی کفپوش</span>
            </div>
            <span data-hero-meta className="hidden sm:inline font-mono text-xs text-white/65">
              OFOGH VARZESH ARIA
            </span>
          </div>

          {/* Masked Large Display Headline inside frame */}
          <div className="max-w-4xl space-y-4">
            <div className="overflow-hidden">
              <h1
                ref={titleRef}
                data-hero-line
                className="hero-sheen-text text-3xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.2] tracking-tight"
              >
                راهکارهای نوین کفپوش برای فضاهای حرفه‌ای
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial 2-Column Below-Frame Introduction & 4-Column Discipline Strip */}
      <Container>
        <div className="pt-8 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div data-hero-below className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl">
              افق ورزش آریا، ارائه‌دهنده راهکارهای تخصصی کفپوش با تمرکز بر کیفیت، دوام و عملکرد.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button to="/products" variant="primary" size="lg">
                <span>مشاهده محصولات</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/about" variant="outline-light" size="lg">
                <span>درباره افق ورزش آریا</span>
              </Button>
            </div>
          </div>

          <div
            data-hero-below
            className="lg:col-span-5 border-t lg:border-t-0 lg:border-r border-white/15 pt-6 lg:pt-0 lg:pr-8 space-y-3 text-sm text-white/70"
          >
            <p className="text-white font-semibold">انتخاب بر مبنای کاربری واقعی فضا</p>
            <p className="leading-relaxed">
              از سالن‌های ورزشی سرپوشیده و باشگاه‌های بدنسازی تا محوطه‌های روباز و سوله‌های صنعتی؛
              بررسی تخصصی پیش از انتخاب متریال.
            </p>
          </div>
        </div>

        {/* 4-Column Discipline Strip */}
        <div
          data-hero-below
          className="mt-10 lg:mt-12 pt-6 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs sm:text-sm"
        >
          <div className="space-y-1">
            <span className="font-mono text-[#F58220] tabular-nums">01</span>
            <p className="font-semibold text-white">کفپوش‌های ورزشی و سالنی</p>
          </div>
          <div className="space-y-1">
            <span className="font-mono text-[#F58220] tabular-nums">02</span>
            <p className="font-semibold text-white">سیستم‌های گرانولی و لاستیکی</p>
          </div>
          <div className="space-y-1">
            <span className="font-mono text-[#F58220] tabular-nums">03</span>
            <p className="font-semibold text-white">پوشش‌های روباز و آکریلیک</p>
          </div>
          <div className="space-y-1">
            <span className="font-mono text-[#F58220] tabular-nums">04</span>
            <p className="font-semibold text-white">کفپوش‌های صنعتی و تجاری</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
