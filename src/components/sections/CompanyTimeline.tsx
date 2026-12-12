import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { COMPANY_MILESTONES, COMPANY_TIMELINE_META } from '../../data/company-history';
import { gsap, ScrollTrigger } from '../../lib/animations';
import { cn, prefersReducedMotion } from '../../lib/utils';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

interface CompanyTimelineProps {
  variant: 'compact' | 'expanded';
}

export function CompanyTimeline({ variant }: CompanyTimelineProps) {
  const milestones =
    variant === 'compact'
      ? COMPANY_MILESTONES.filter((m) => m.showInCompact)
      : COMPANY_MILESTONES;

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackWrapperRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const wrapper = trackWrapperRef.current;
    const progressEl = progressLineRef.current;
    if (!wrapper) return;

    if (reduced) {
      if (progressEl) {
        progressEl.style.transform = 'scaleY(1)';
      }
      return;
    }

    const ctx = gsap.context(() => {
      if (progressEl) {
        gsap.fromTo(
          progressEl,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: true,
            },
          },
        );
      }

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [milestones.length, variant]);

  const activeMilestone = milestones[activeIndex] ?? milestones[0];

  const handleMilestoneSelect = (index: number) => {
    setActiveIndex(index);
    const target = itemRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="company-timeline-heading"
      className="py-20 lg:py-28 bg-[#101010] text-white border-t border-white/10"
    >
      <Container>
        <div className="space-y-12 lg:space-y-16">
          <SectionHeading
            index="05"
            label="مسیر و تاریخچه مجموعه (محتوای نمونه قابل ویرایش)"
            title={
              variant === 'compact'
                ? 'روایت شکل‌گیری و توسعه افق ورزش آریا'
                : 'مسیر رشد، تخصص و توسعه راهکارهای کفپوش'
            }
            description={COMPANY_TIMELINE_META.notice}
            theme="dark"
            action={
              variant === 'compact' ? (
                <Button to="/about" variant="outline-light" size="md">
                  <span>مشاهده تاریخچه کامل</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : undefined
            }
          />

          <div
            id="company-timeline-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* Right column in RTL: Scroll-driven vertical milestones */}
            <div ref={trackWrapperRef} className="lg:col-span-6 relative pr-8 sm:pr-10">
              {/* Background vertical hairline */}
              <div
                className="absolute top-3 bottom-3 right-3 sm:right-3.5 w-[2px] bg-white/10"
                aria-hidden="true"
              />
              {/* Animated orange progress fill */}
              <div
                ref={progressLineRef}
                className="absolute top-3 bottom-3 right-3 sm:right-3.5 w-[2px] bg-[#F58220] origin-top"
                style={{ transform: 'scaleY(0)' }}
                aria-hidden="true"
              />

              <div className="space-y-6 sm:space-y-8">
                {milestones.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const isPast = idx < activeIndex;

                  return (
                    <div
                      key={item.id}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      className="relative"
                    >
                      {/* Timeline Node Indicator */}
                      <button
                        type="button"
                        onClick={() => handleMilestoneSelect(idx)}
                        aria-label={`مشاهده مرحله ${item.stepNumber}: ${item.title}`}
                        className={cn(
                          'absolute -right-8 sm:-right-10 top-6 h-7 w-7 rounded-full flex items-center justify-center border transition-colors duration-200 cursor-pointer',
                          isActive
                            ? 'bg-[#F58220] border-[#F58220] text-[#111111]'
                            : isPast
                              ? 'bg-[#1A1A1A] border-[#F58220] text-[#F58220]'
                              : 'bg-[#101010] border-white/25 text-white/45 hover:border-white/50',
                        )}
                      >
                        <span className="font-mono text-[11px] font-semibold tabular-nums">
                          {item.stepNumber}
                        </span>
                      </button>

                      {/* Milestone Content Block */}
                      <div
                        onClick={() => setActiveIndex(idx)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveIndex(idx);
                          }
                        }}
                        className={cn(
                          'p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer',
                          isActive
                            ? 'bg-[#1A1A1A] border-[#F58220]/70'
                            : isPast
                              ? 'bg-[#141414] border-white/12 opacity-85 hover:opacity-100'
                              : 'bg-transparent border-white/8 opacity-55 hover:opacity-85',
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-white/55 mb-2">
                          <span className={cn(isActive ? 'text-[#F58220] font-medium' : '')}>
                            {item.periodPlaceholder}
                          </span>
                        </div>

                        <h3
                          className={cn(
                            'text-lg sm:text-xl font-bold transition-colors',
                            isActive ? 'text-white' : 'text-white/80',
                          )}
                        >
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-sm font-medium text-white/65">
                          {item.subtitle}
                        </p>

                        <p className="mt-3 text-sm text-white/65 leading-relaxed">
                          {item.description}
                        </p>

                        {variant === 'expanded' && (
                          <ul className="mt-4 pt-4 border-t border-white/10 space-y-2">
                            {item.highlights.map((hl) => (
                              <li
                                key={hl}
                                className="flex items-start gap-2 text-xs sm:text-sm text-white/75"
                              >
                                <Check
                                  className="h-4 w-4 text-[#F58220] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Mobile inline preview */}
                        <div className="mt-5 lg:hidden overflow-hidden rounded-xl border border-white/10 aspect-[4/3]">
                          <SafeImage
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            wrapperClassName="w-full h-full"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Left column in RTL (Desktop Sticky Visual Stage) */}
            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
              <div className="rounded-3xl border border-white/15 bg-[#1A1A1A] overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                  {milestones.map((item, idx) => (
                    <div
                      key={item.id}
                      className={cn(
                        'absolute inset-0 transition-opacity duration-500',
                        idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none',
                      )}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        wrapperClassName="w-full h-full"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-[#101010]/25 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                  ))}

                  <div className="absolute bottom-0 inset-x-0 z-20 p-6 sm:p-8 flex items-end justify-between gap-6">
                    <div className="space-y-1.5">
                      <span className="text-xs font-mono text-[#F58220] tabular-nums">
                        {activeMilestone.stepNumber} · {activeMilestone.periodPlaceholder}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-bold text-white">
                        {activeMilestone.title}
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4 border-t border-white/10">
                  <p className="text-sm text-white/80 leading-relaxed">
                    {activeMilestone.subtitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {activeMilestone.highlights.map((hl) => (
                      <div
                        key={hl}
                        className="flex items-start gap-2.5 text-xs text-white/70 bg-[#141414] p-3 rounded-xl border border-white/8"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F58220] shrink-0 mt-1.5" aria-hidden="true" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                  {variant === 'compact' && (
                    <div className="pt-2">
                      <Link
                        to="/about"
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#F58220] hover:underline"
                      >
                        <span>مشاهده جزئیات کامل در صفحه درباره ما</span>
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
