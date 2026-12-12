import { useRef } from 'react';
import { Award, Compass, Layers, ShieldCheck, Users, Wrench } from 'lucide-react';
import { useGSAPReveal } from '../hooks/useGSAPAnimations';
import { PageMeta } from '../components/ui/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { SectionHeading } from '../components/ui/SectionHeading';
import { LensImage } from '../components/ui/LensImage';
import { CompanyTimeline } from '../components/sections/CompanyTimeline';
import { FinalCTA } from '../components/sections/FinalCTA';

const ABOUT_HERO_WORDS =
  'تلفیق نگاه مهندسی و کیفیت متریال در راهکارهای تخصصی کفپوش'.split(' ');

const COMPANY_VALUES = [
  {
    index: '01',
    icon: Award,
    title: 'کیفیت متریال و ساختار',
    description:
      'انتخاب سیستم‌هایی که از نظر ترکیب لایه‌ها، تراکم و مقاومت سطحی پاسخگوی کاربری واقعی فضا باشند.',
  },
  {
    index: '02',
    icon: ShieldCheck,
    title: 'اطمینان و شفافیت فنی',
    description:
      'ارائه اطلاعات دقیق، واقعی و قابل ارزیابی به کارفرمایان بدون ادعاهای غیرمستند یا اطلاعات مبهم.',
  },
  {
    index: '03',
    icon: Compass,
    title: 'نوآوری در راهکارها',
    description:
      'به‌کارگیری سیستم‌های نوین کفپوش در فضاهای ورزشی، تجاری و صنعتی همگام با استانداردهای روز معماری.',
  },
  {
    index: '04',
    icon: Users,
    title: 'مشتری‌مداری و همراهی',
    description:
      'همراهی با کارفرما از مرحله نیازسنجی فضا تا انتخاب متریال و ارائه راهنمای نگهداری پس از اجرا.',
  },
];

const CAPABILITIES = [
  {
    icon: Layers,
    title: 'تنوع سبد محصولات',
    description:
      'امکان پوشش نیازهای متنوع از سالن‌های ورزشی سرپوشیده و باشگاه‌های بدنسازی تا محوطه‌های روباز و سوله‌های صنعتی.',
  },
  {
    icon: Wrench,
    title: 'رویکرد فنی و مهندسی',
    description:
      'بررسی شرایط زیرسازی، رطوبت محیط، میزان تردد و نوع بارگذاری پیش از معرفی گزینه نهایی کفپوش.',
  },
  {
    icon: ShieldCheck,
    title: 'تخصص در کاربری‌های گوناگون',
    description:
      'شناخت تفاوت‌های عملکردی بین رشته‌های ورزشی، فضاهای تجاری و محیط‌های صنعتی برای پیشنهاد دقیق‌تر.',
  },
];

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGSAPReveal(pageRef);

  return (
    <div ref={pageRef}>
      <PageMeta
        title="درباره ما | افق ورزش آریا — راهکارهای تخصصی کفپوش"
        description="آشنایی با رویکرد، ماموریت، ارزش‌ها، توانمندی‌ها و مسیر توسعه مجموعه افق ورزش آریا در ارائه سیستم‌های تخصصی کفپوش."
      />

      {/* 1. About Hero with Editorial Dual-Layer Lens Photo */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#101010] text-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionLabel label="درباره افق ورزش آریا" theme="dark" />
              <h1
                data-words-reveal
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] text-white"
              >
                {ABOUT_HERO_WORDS.map((word, idx) => (
                  <span key={`${word}-${idx}`} data-word className="inline-block ml-2">
                    {word}
                  </span>
                ))}
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                افق ورزش آریا با هدف ارائه راهکارهای تخصصی و قابل اتکا در حوزه کفپوش‌های ورزشی،
                تجاری و صنعتی شکل گرفته است تا انتخاب پوشش کف بر پایه شناخت فنی و نیاز واقعی هر
                فضا انجام شود.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-3xl border border-white/15 overflow-hidden bg-[#1A1A1A]">
                <LensImage
                  src="/src/assets/images/about_material_samples_1797060584994.jpg"
                  alt="نمونه متریال‌های تخصصی کفپوش افق ورزش آریا"
                  loading="eager"
                  wrapperClassName="rounded-3xl"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Company Overview: Intro, Mission, Vision, Philosophy */}
      <section className="py-20 lg:py-28 bg-[#F7F7F5] text-[#111111]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-5 space-y-5">
              <SectionLabel index="01" label="معرفی و فلسفه کاری" />
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.35] text-[#111111]">
                فراتر از عرضه محصول؛ تمرکز بر عملکرد صحیح فضا
              </h2>
              <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                بخش معرفی شرکت در این صفحه با ساختاری شفاف تنظیم شده است تا اطلاعات رسمی، سوابق
                دقیق و مستندات مجموعه بدون ابهام در آن جایگزین شود.
              </p>
            </div>

            <div data-reveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#111111]/12 space-y-3">
                <span className="font-mono text-xs text-[#F58220]">ماموریت (Mission)</span>
                <h3 className="text-lg font-bold text-[#111111]">تأمین راهکارهای متناسب با کاربری</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  کمک به کارفرمایان، معماران و مدیران پروژه‌ها برای انتخاب سیستم کفپوشی که از نظر
                  ایمنی، دوام و نگهداری بیشترین هماهنگی را با محیط مورد نظر داشته باشد.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#111111]/12 space-y-3">
                <span className="font-mono text-xs text-[#F58220]">چشم‌انداز (Vision)</span>
                <h3 className="text-lg font-bold text-[#111111]">مرجع تخصصی و قابل اعتماد</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  ایجاد استانداردهای حرفه‌ای در معرفی، مشاوره فنی و تأمین کفپوش‌های تخصصی در
                  پروژه‌های ورزشی، تجاری و صنعتی کشور.
                </p>
              </div>

              <div className="sm:col-span-2 p-6 sm:p-8 rounded-2xl bg-[#111111] text-white border border-[#111111] space-y-3">
                <span className="font-mono text-xs text-[#F58220]">فلسفه کسب‌وکار</span>
                <h3 className="text-lg font-bold text-white">تعهد به کیفیت پایدار و مشاوره صادقانه</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  باور ما بر این است که انتخاب درست کفپوش یک سرمایه‌گذاری بلندمدت بر روی زیرساخت
                  فضاست. به همین دلیل، بررسی شرایط واقعی پروژه بر پیشنهاد شتاب‌زده اولویت دارد.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Company Values */}
      <section className="py-20 lg:py-28 bg-white text-[#111111] border-t border-[#111111]/10">
        <Container>
          <div className="space-y-12 lg:space-y-16">
            <div data-reveal>
              <SectionHeading
                index="02"
                label="ارزش‌های محوری"
                title="اصولی که تصمیم‌های ما را هدایت می‌کنند"
                description="چهار ستون اصلی در تعامل با پروژه‌ها، تامین‌کنندگان و کارفرمایان افق ورزش آریا."
              />
            </div>

            <div
              data-reveal
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {COMPANY_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.index}
                    className="p-6 sm:p-8 rounded-2xl border border-[#111111]/12 space-y-6 bg-white hover:bg-[#F7F7F5] hover:border-[#F58220]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#F58220]">
                        {val.index}
                      </span>
                      <Icon className="h-5 w-5 text-[#111111]" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="space-y-2.5">
                      <h3 className="text-lg font-bold text-[#111111]">{val.title}</h3>
                      <p className="text-sm text-[#555555] leading-relaxed">{val.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Shared Expanded CompanyTimeline Component */}
      <CompanyTimeline variant="expanded" />

      {/* 5. Capabilities */}
      <section className="py-20 lg:py-28 bg-[#F7F7F5] text-[#111111]">
        <Container>
          <div className="space-y-12 lg:space-y-16">
            <div data-reveal>
              <SectionHeading
                index="06"
                label="توانمندی‌های تخصصی"
                title="زیرساخت دانش و سبد راهکارهای افق ورزش آریا"
              />
            </div>

            <div data-reveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CAPABILITIES.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="p-7 sm:p-8 rounded-2xl bg-white border border-[#111111]/12 space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#F58220] tabular-nums">
                        0{idx + 1}
                      </span>
                      <Icon className="h-5 w-5 text-[#111111]" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-[#111111]">{cap.title}</h3>
                    <p className="text-sm text-[#555555] leading-relaxed">{cap.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Final CTA */}
      <FinalCTA
        title="آماده دریافت مشاوره تخصصی برای پروژه خود هستید؟"
        description="با تیم افق ورزش آریا تماس بگیرید تا متناسب با نوع فضا و کاربری مورد نظر، گزینه‌های کفپوش را بررسی کنیم."
      />
    </div>
  );
}
