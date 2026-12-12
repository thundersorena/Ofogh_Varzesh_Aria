import { lazy, Suspense, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useGSAPReveal } from '../../hooks/useGSAPAnimations';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { LensImage } from '../ui/LensImage';

const FlooringSurfaceExplorer = lazy(() =>
  import('../three/FlooringSurfaceExplorer').then((m) => ({ default: m.FlooringSurfaceExplorer })),
);

const STATEMENT_WORDS =
  'رویکرد مهندسی در انتخاب و ارائه سیستم‌های تخصصی کفپوش برای فضاهایی که دوام، ایمنی و عملکرد در آن‌ها حرف اول را می‌زند.'.split(
    ' ',
  );

export function BrandIntroduction() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#F7F7F5] text-[#111111]">
      <Container>
        {/* Editorial Brand Intro Split with Word-by-Word Illumination + Dual-Layer Lens Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <SectionLabel index="01" label="معرفی مجموعه" />

              <h2
                data-words-reveal
                className="text-2xl sm:text-4xl lg:text-[40px] font-bold leading-[1.35] text-[#111111]"
              >
                {STATEMENT_WORDS.map((word, idx) => (
                  <span key={`${word}-${idx}`} data-word className="inline-block ml-2">
                    {word}
                  </span>
                ))}
              </h2>

              <p data-reveal className="text-base text-[#444444] leading-relaxed">
                در پروژه‌های ورزشی، تجاری و صنعتی، کف فضا بیشترین تماس مکانیکی و ترافیکی را تجربه
                می‌کند. افق ورزش آریا با نگاه فنی به ساختار زیرسازی، کاربری دقیق فضا و دوام
                بلندمدت متریال، راهکارهایی متناسب با نیاز واقعی هر محیط ارائه می‌دهد.
              </p>
              <p data-reveal className="text-sm sm:text-base text-[#555555] leading-relaxed">
                تمرکز ما بر شفافیت اطلاعات فنی، تنوع کاربردی و همراهی حرفه‌ای با معماران،
                مهندسان و مدیران مجموعه‌های ورزشی و صنعتی است.
              </p>
            </div>

            <div
              data-reveal
              className="pt-4 flex flex-wrap items-center gap-4 border-t border-[#111111]/10"
            >
              <Button to="/about" variant="secondary" size="md">
                <span>آشنایی بیشتر با افق ورزش آریا</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="outline-dark" size="md">
                <span>درخواست مشاوره فنی</span>
              </Button>
            </div>
          </div>

          <div data-reveal className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-3xl border border-[#111111]/12 bg-[#1A1A1A] overflow-hidden">
              <LensImage
                src="/src/assets/images/about_material_samples_1797060584994.jpg"
                alt="نمونه‌های متریال کفپوش ورزشی و صنعتی افق ورزش آریا"
                wrapperClassName="rounded-3xl"
              />
            </div>
          </div>
        </div>

        {/* Interactive 3D Material Studio Block */}
        <div
          data-reveal
          className="mt-16 lg:mt-24 pt-14 lg:pt-16 border-t border-[#111111]/10 space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <SectionLabel index="02" label="آزمایشگاه بصری متریال" />
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#111111]">
                بررسی ساختار لایه‌ای سیستم‌های کفپوش در نمای سه‌بعدی
              </h3>
              <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                متریال‌های نمونه را انتخاب کنید و چیدمان لایه‌های سطحی، میانی و زیرسازی را در
                زاویه دید تعاملی بررسی نمایید.
              </p>
            </div>
            <p className="text-xs text-[#777777]">
              نکته: حرکت نشانگر روی صحنه زاویه نور و سطح را تغییر می‌دهد.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="w-full h-[460px] sm:h-[540px] rounded-3xl bg-[#101010] border border-white/10 flex items-center justify-center text-white/70 text-sm">
                در حال بارگذاری نمایشگر تعاملی متریال...
              </div>
            }
          >
            <FlooringSurfaceExplorer />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
