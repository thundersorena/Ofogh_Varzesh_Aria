import { useRef } from 'react';
import { Layers, ShieldCheck, Compass, SlidersHorizontal } from 'lucide-react';
import { useGSAPReveal } from '../../hooks/useGSAPAnimations';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

const PILLARS = [
  {
    index: '01',
    icon: Layers,
    title: 'تنوع راهکارهای کفپوش',
    description:
      'پوشش‌دهی طیف گسترده‌ای از سیستم‌های ورزشی، گرانولی، لاستیکی، PVC، روباز و صنعتی در یک ساختار یکپارچه.',
  },
  {
    index: '02',
    icon: ShieldCheck,
    title: 'توجه به کیفیت و دوام',
    description:
      'اولویت‌بندی متریال‌های مقاوم در برابر سایش، ضربه و شرایط محیطی برای حفظ کارایی در بهره‌برداری طولانی‌مدت.',
  },
  {
    index: '03',
    icon: Compass,
    title: 'ارائه راهکار متناسب با کاربری فضا',
    description:
      'تحلیل نوع فعالیت، تردد و ویژگی‌های بستر پیش از پیشنهاد کفپوش جهت جلوگیری از انتخاب‌های نامتناسب.',
  },
  {
    index: '04',
    icon: SlidersHorizontal,
    title: 'رویکرد تخصصی در انتخاب محصولات',
    description:
      'نگاه فنی به جزئیات لایه‌بندی، زیرسازی و نگهداری به جای عرضه صرف و بدون ارزیابی مهندسی.',
  },
];

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white text-[#111111] border-t border-[#111111]/10"
    >
      <Container>
        <div className="space-y-12 lg:space-y-16">
          <div data-reveal>
            <SectionHeading
              index="04.۵"
              label="رویکرد افق ورزش آریا"
              title="چرا انتخاب تخصصی کفپوش اهمیت دارد؟"
              description="تمرکز ما بر ارائه راهکارهایی است که هم از نظر فنی پاسخگوی نیاز فضا باشند و هم شفافیت کامل را برای تصمیم‌گیری مدیران پروژه فراهم کنند."
            />
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.index}
                  className="p-6 sm:p-8 rounded-2xl border border-[#111111]/12 flex flex-col justify-between gap-8 bg-white hover:bg-[#F7F7F5] hover:border-[#F58220]/50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#F58220]">
                      {item.index}
                    </span>
                    <Icon className="h-5 w-5 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-[#111111] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
