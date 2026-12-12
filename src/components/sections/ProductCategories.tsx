import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FLOORING_CATEGORIES } from '../../data/categories';
import { gsap } from '../../lib/animations';
import { useGSAPReveal } from '../../hooks/useGSAPAnimations';
import { cn, prefersReducedMotion } from '../../lib/utils';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

export function ProductCategories() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-cat-card]'));
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const img = card.querySelector<HTMLElement>('img');
      if (!img) return;
      const xTo = gsap.quickTo(img, 'xPercent', { duration: 0.8, ease: 'power3.out' });

      const onMove = (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        xTo((((e.clientX - rect.left) / rect.width) - 0.5) * -4.5);
      };
      const onLeave = () => xTo(0);

      card.addEventListener('pointermove', onMove, { passive: true });
      card.addEventListener('pointerleave', onLeave, { passive: true });

      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white text-[#111111] border-y border-[#111111]/10"
    >
      <Container>
        <div className="space-y-12 lg:space-y-16">
          <div data-reveal>
            <SectionHeading
              index="03"
              label="دسته‌بندی‌های نمونه محصولات"
              title="طیف متنوع راهکارهای کفپوش متناسب با هر فضا"
              description="دسته‌بندی‌های زیر به عنوان ساختار نمونه کاتالوگ جهت نمایش تنوع کاربردی طراحی شده‌اند و آماده سفارشی‌سازی بر اساس سبد نهایی محصولات شرکت هستند."
              action={
                <Button to="/products" variant="outline-dark" size="md">
                  <span>مشاهده همه محصولات</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
          </div>

          {/* Asymmetric Architectural Grid with pointer-tracked image shift */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {FLOORING_CATEGORIES.map((category, idx) => {
              const isWide = idx === 0 || idx === 6;
              return (
                <Link
                  key={category.id}
                  to={`/products?category=${category.slug}`}
                  data-reveal
                  data-cat-card
                  className={cn(
                    'group relative overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#111111] text-white flex flex-col justify-end min-h-[280px] sm:min-h-[320px] transition-colors duration-300 hover:border-[#F58220]',
                    isWide ? 'lg:col-span-6' : idx < 3 ? 'lg:col-span-3' : 'lg:col-span-4',
                  )}
                >
                  <div className="absolute inset-0 overflow-hidden">
                    <SafeImage
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover scale-105 transition-transform duration-700 ease-out group-hover:scale-110"
                      wrapperClassName="w-full h-full"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/55 to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative z-10 p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-white/65">
                      <span className="font-mono tabular-nums text-[#F58220]">
                        {category.sampleCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{category.englishLabel}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-[#F58220] transition-colors">
                      {category.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-2">
                      {category.shortDescription}
                    </p>

                    <div className="pt-2 inline-flex items-center gap-2 text-xs font-medium text-[#F58220]">
                      <span>بررسی نمونه‌ها</span>
                      <ArrowLeft
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
