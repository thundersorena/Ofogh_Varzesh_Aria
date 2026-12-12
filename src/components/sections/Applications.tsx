import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { gsap } from '../../lib/animations';
import { useGSAPReveal } from '../../hooks/useGSAPAnimations';
import { prefersReducedMotion } from '../../lib/utils';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SafeImage } from '../ui/SafeImage';

const APPLICATION_AREAS = [
  {
    id: 'app-01',
    title: 'سالن‌های ورزشی',
    categorySlug: 'sports-hall-flooring',
    badge: 'کاربری چندمنظوره',
    note: 'کفپوش‌های یکپارچه سرپوشیده با تمرکز بر جذب ضربه، بازگشت انرژی استاندارد و خط‌کشی دقیق رشته‌های توپی.',
    image: '/src/assets/images/hero_sports_arena_1797060585103.jpg',
  },
  {
    id: 'app-02',
    title: 'باشگاه‌های بدنسازی',
    categorySlug: 'granule-flooring',
    badge: 'تمرینات پرفشار',
    note: 'تحمل ضربه مستقیم وزنه‌ها و تجهیزات قدرتی، کاهش انتقال صدا به طبقات زیرین و بافت سطحی ایمن و غیرلغزنده.',
    image: '/src/assets/images/flooring_rubber_granule_1797060586268.jpg',
  },
  {
    id: 'app-03',
    title: 'فضاهای تجاری و عمومی',
    categorySlug: 'pvc-flooring',
    badge: 'تردد مستمر',
    note: 'هماهنگی با معماری داخلی مدرن، نظافت سریع و حفظ ظاهر یکدست در راهروها، مراکز آموزشی و فضاهای اداری.',
    image: '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
  },
  {
    id: 'app-04',
    title: 'محیط‌های صنعتی',
    categorySlug: 'industrial-flooring',
    badge: 'بارهای سنگین',
    note: 'روکش‌های یکپارچه بدون درز برای مقاومت در برابر سایش مکانیکی، تردد ماشین‌آلات و نگهداری صنعتی.',
    image: '/src/assets/images/flooring_industrial_epoxy_1797060587191.jpg',
  },
  {
    id: 'app-05',
    title: 'محوطه‌های ورزشی روباز',
    categorySlug: 'outdoor-flooring',
    badge: 'مقاوم در برابر UV',
    note: 'سیستم‌های تخصصی زمین‌های روباز با پایداری رنگی در برابر تابش خورشید، تغییرات دمایی و رطوبت.',
    image: '/src/assets/images/flooring_outdoor_court_1797060586362.jpg',
  },
  {
    id: 'app-06',
    title: 'فضاهای تمرینی اختصاصی',
    categorySlug: 'rubber-flooring',
    badge: 'انعطاف و دوام',
    note: 'تامین رول‌ها و تایل‌های لاستیکی برای مسیرهای دویدن سرعتی، تمرینات فانکشنال و فضاهای عمومی ایمن.',
    image: '/src/assets/images/about_material_samples_1797060584994.jpg',
  },
];

export function Applications() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackRef = useRef<HTMLUListElement | null>(null);

  useGSAPReveal(sectionRef);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || prefersReducedMotion()) return;

    const cards = Array.from(stack.querySelectorAll<HTMLElement>('[data-stack-card]'));
    if (cards.length < 2) return;

    const ctx = gsap.context(() => {
      cards.slice(0, -1).forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        gsap.to(card, {
          scale: 0.93 + idx * 0.01,
          '--dim': 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 86%',
            end: () => `top ${88 + (idx + 1) * 12}px`,
            scrub: true,
          },
        });
      });
    }, stackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#F7F7F5] text-[#111111]">
      <Container>
        <div className="space-y-12 lg:space-y-16">
          <div data-reveal>
            <SectionHeading
              index="06"
              label="حوزه‌های کاربرد (موارد نمونه)"
              title="کفپوش‌ها در چه فضاهایی به کار گرفته می‌شوند؟"
              description="موارد زیر نمونه‌های متداول کاربرد راهکارهای کفپوش در فضاهای ورزشی، عمومی و صنعتی هستند و به عنوان مرجع آشنایی با کاربری‌ها ارائه شده‌اند."
            />
          </div>

          {/* Scroll-Driven Stacking Cards */}
          <ul ref={stackRef} className="space-y-5 list-none m-0 p-0">
            {APPLICATION_AREAS.map((area, index) => (
              <li
                key={area.id}
                data-stack-card
                style={{ top: `calc(88px + ${index * 12}px)` }}
                className="stack-card-surface lg:sticky origin-top rounded-3xl bg-white border border-[#111111]/12 shadow-[0_-14px_40px_rgba(16,16,16,0.08)] overflow-hidden will-change-transform"
              >
                <Link
                  to={`/products?category=${area.categorySlug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[280px] lg:min-h-[310px]"
                >
                  <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-[#F58220]">
                        <span
                          className="inline-block h-1.5 w-1.5 border border-[#F58220] rotate-45"
                          aria-hidden="true"
                        />
                        <span>{area.badge}</span>
                      </span>
                      <span className="font-mono text-[#777777] tabular-nums">
                        0{index + 1} / 0{APPLICATION_AREAS.length}
                      </span>
                    </div>

                    <div className="space-y-3 max-w-xl">
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#111111] group-hover:text-[#F58220] transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                        {area.note}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#111111]/10 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111111] group-hover:text-[#F58220]">
                      <span>مشاهده دسته‌بندی مرتبط</span>
                      <ArrowLeft
                        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto bg-[#1A1A1A] overflow-hidden">
                    <SafeImage
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      wrapperClassName="w-full h-full"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
