import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { cn } from '../lib/utils';
import { PageMeta } from '../components/ui/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Button } from '../components/ui/Button';

export interface ContactInquiryPayload {
  spaceCategory: 'sports' | 'gym' | 'industrial';
  subType: string;
  fullName: string;
  phone: string;
  email: string;
  areaEstimate: string;
  message: string;
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

const SPACE_CATEGORIES: Array<{
  id: 'sports' | 'gym' | 'industrial';
  label: string;
  subLabel: string;
  options: string[];
}> = [
  {
    id: 'sports',
    label: 'سالن و فضای ورزشی',
    subLabel: 'نوع کفپوش یا کاربری ورزشی',
    options: [
      'کفپوش PVC سالنی چندمنظوره',
      'کفپوش زمین‌های روباز (آکریلیک)',
      'کفپوش سالن‌های مسابقه‌ای',
      'مشاوره انتخاب سیستم ورزشی',
    ],
  },
  {
    id: 'gym',
    label: 'باشگاه و بدنسازی',
    subLabel: 'بخش یا نوع متریال مورد نظر',
    options: [
      'تایل گرانولی متراکم EPDM',
      'رول لاستیکی ورزشی',
      'بخش وزنه‌برداری و کراس‌فیت',
      'مشاوره تجهیز باشگاه',
    ],
  },
  {
    id: 'industrial',
    label: 'صنعتی، تجاری و عمومی',
    subLabel: 'نوع فضا یا پوشش مدنظر',
    options: [
      'کفپوش یکپارچه صنعتی (اپوکسی/پلی‌یورتان)',
      'کفپوش PVC فضاهای تجاری و اداری',
      'پوشش فضاهای عمومی پرتردد',
      'نیاز به بررسی کارشناسی',
    ],
  },
];

/**
 * Isolated frontend submission handler prepared for future backend API integration.
 */
async function submitContactInquiry(payload: ContactInquiryPayload): Promise<{ ok: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 850));
  if (!payload.fullName.trim() || !payload.phone.trim() || !payload.message.trim()) {
    throw new Error('اطلاعات ضروری فرم تکمیل نشده است.');
  }
  return { ok: true };
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product');

  const [form, setForm] = useState<ContactInquiryPayload>({
    spaceCategory: 'sports',
    subType: SPACE_CATEGORIES[0].options[0],
    fullName: '',
    phone: '',
    email: '',
    areaEstimate: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactInquiryPayload, string>>>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [serverError, setServerError] = useState<string>('');

  const activeCategoryObj =
    SPACE_CATEGORIES.find((c) => c.id === form.spaceCategory) || SPACE_CATEGORIES[0];

  useEffect(() => {
    if (productParam) {
      setForm((prev) => ({
        ...prev,
        message: prev.message || `درخواست دریافت اطلاعات فنی و مشاوره درباره محصول: ${productParam}`,
      }));
    }
  }, [productParam]);

  const handleSpaceSwitch = (categoryId: 'sports' | 'gym' | 'industrial') => {
    const nextCat = SPACE_CATEGORIES.find((c) => c.id === categoryId) || SPACE_CATEGORIES[0];
    setForm((prev) => ({
      ...prev,
      spaceCategory: categoryId,
      subType: nextCat.options[0],
    }));
  };

  const validateField = (
    field: keyof ContactInquiryPayload,
    value: string,
  ): string | undefined => {
    if (field === 'fullName') {
      if (!value.trim() || value.trim().length < 2) {
        return 'لطفاً نام و نام خانوادگی معتبر وارد کنید.';
      }
    }
    if (field === 'phone') {
      const normalized = value.replace(/[\s-]/g, '');
      if (!normalized || !/^(0|\+98|0098)?[0-9]{8,12}$/.test(normalized)) {
        return 'لطفاً شماره تماس معتبر وارد کنید (مثال: 09120000000).';
      }
    }
    if (field === 'email') {
      if (value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'فرمت نشانی ایمیل واردشده صحیح نیست.';
      }
    }
    if (field === 'message') {
      if (!value.trim() || value.trim().length < 10) {
        return 'لطفاً شرح درخواست خود را حداقل در ۱۰ کاراکتر بنویسید.';
      }
    }
    return undefined;
  };

  const validateAll = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactInquiryPayload, string>> = {};
    (['fullName', 'phone', 'email', 'message'] as const).forEach((key) => {
      const err = validateField(key, form[key]);
      if (err) nextErrors[key] = err;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError('');

    if (!validateAll()) return;

    setStatus('submitting');
    try {
      await submitContactInquiry(form);
      setStatus('success');
      setErrors({});
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error ? err.message : 'خطایی در ثبت آزمایشی فرم رخ داد. لطفاً دوباره تلاش کنید.',
      );
    }
  };

  const handleReset = () => {
    setForm({
      spaceCategory: 'sports',
      subType: SPACE_CATEGORIES[0].options[0],
      fullName: '',
      phone: '',
      email: '',
      areaEstimate: '',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    setServerError('');
  };

  return (
    <div>
      <PageMeta
        title="تماس با ما | افق ورزش آریا"
        description="ارتباط با کارشناسان افق ورزش آریا جهت مشاوره تخصصی و دریافت اطلاعات درباره سیستم‌های کفپوش ورزشی، تجاری و صنعتی."
      />

      {/* Contact Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-[#101010] text-white border-b border-white/10 arch-grid-dark">
        <Container>
          <div className="max-w-3xl space-y-5">
            <SectionLabel label="ارتباط و مشاوره تخصصی" theme="dark" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] text-white">
              گفتگو با تیم افق ورزش آریا
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed">
              نوع فضای پروژه خود را انتخاب کرده و جزئیات درخواست را ثبت کنید تا کارشناسان ما
              گزینه‌های مناسب کفپوش را با شما بررسی نمایند.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 lg:py-24 bg-[#F7F7F5] text-[#111111]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Info Placeholders + Map Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-white border border-[#111111]/12 p-6 sm:p-8 space-y-6">
                <div className="space-y-2 pb-4 border-b border-[#111111]/10">
                  <h2 className="text-xl font-bold text-[#111111]">اطلاعات تماس (ساختار نمونه)</h2>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    {SITE_CONFIG.contactPlaceholders.inquiryNotice}
                  </p>
                </div>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <span className="block text-xs text-[#777777]">تلفن تماس</span>
                      <span className="font-medium text-[#111111]">
                        {SITE_CONFIG.contactPlaceholders.phone}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <span className="block text-xs text-[#777777]">پست الکترونیک</span>
                      <span className="font-mono text-xs sm:text-sm font-medium text-[#111111]" dir="ltr">
                        {SITE_CONFIG.contactPlaceholders.email}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <span className="block text-xs text-[#777777]">نشانی</span>
                      <span className="font-medium text-[#111111]">
                        {SITE_CONFIG.contactPlaceholders.address}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Clock className="h-5 w-5 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <span className="block text-xs text-[#777777]">ساعات پاسخگویی</span>
                      <span className="font-medium text-[#111111]">
                        {SITE_CONFIG.contactPlaceholders.workingHours}
                      </span>
                    </div>
                  </li>
                </ul>

                <div className="pt-5 border-t border-[#111111]/10 space-y-3">
                  <h3 className="text-xs font-semibold text-[#777777]">شبکه‌های اجتماعی (نمونه)</h3>
                  <div className="flex flex-wrap gap-2">
                    {SITE_CONFIG.socialLinks.map((social) => (
                      <span
                        key={social.id}
                        className="px-3 py-1.5 rounded-xl bg-[#F7F7F5] border border-[#111111]/12 text-xs text-[#333333]"
                      >
                        {social.label}: {social.handlePlaceholder}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Architectural Map Placeholder */}
              <div className="rounded-3xl bg-[#1A1A1A] text-white border border-[#111111]/15 p-6 sm:p-8 arch-grid-dark space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#F58220] font-medium">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>جایگاه نقشه موقعیت مکانی</span>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">
                  این بخش برای اتصال نقشه موقعیت دفتر یا نمایشگاه افق ورزش آریا پس از ثبت نشانی
                  نهایی آماده شده است.
                </p>
              </div>
            </div>

            {/* Interactive Segmented Inquiry Builder (inspired by barrieautowreckers.ca 3-step triage) */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#111111]/12 p-6 sm:p-10">
              <div className="space-y-2 pb-6 mb-6 border-b border-[#111111]/10">
                <h2 className="text-xl sm:text-2xl font-bold text-[#111111]">
                  فرم هوشمند درخواست مشاوره و اطلاعات
                </h2>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  توجه: این فرم به صورت نمایشی (Frontend-Only) پیاده‌سازی شده و پس از اتصال به
                  سرور، پیام‌ها مستقیماً ارسال خواهند شد.
                </p>
              </div>

              {status === 'success' ? (
                <div role="status" className="py-8 space-y-6">
                  <div className="h-14 w-14 rounded-2xl flex items-center justify-center bg-[#F58220]/15 text-[#F58220]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#111111]">
                      درخواست شما در حالت آزمایشی با موفقیت ثبت و بررسی شد.
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed">
                      به دلیل عدم اتصال به سرویس سرور در این نسخه، اطلاعات به خارج از مرورگر
                      ارسال نشده است. پس از اتصال API، جزئیات انتخابی شما برای تیم فنی ارسال
                      می‌شود.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F5] border border-[#111111]/10 text-xs sm:text-sm space-y-1.5 text-[#333333]">
                    <p>
                      <span className="text-[#777777]">حوزه کاربری:</span>{' '}
                      <span className="font-semibold">{activeCategoryObj.label}</span>
                    </p>
                    <p>
                      <span className="text-[#777777]">گزینه انتخاب‌شده:</span>{' '}
                      <span className="font-semibold">{form.subType}</span>
                    </p>
                  </div>
                  <Button type="button" variant="secondary" size="md" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>ثبت درخواست جدید</span>
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {status === 'error' && serverError && (
                    <div
                      role="alert"
                      className="p-4 rounded-2xl bg-red-50 border border-red-400 flex items-start gap-3 text-red-900"
                    >
                      <AlertCircle
                        className="h-5 w-5 text-red-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-medium">{serverError}</p>
                    </div>
                  )}

                  {/* Step 1: Segmented Space Selector */}
                  <div className="space-y-2.5">
                    <span className="block text-sm font-semibold text-[#111111]">
                      ۱. نوع کاربری فضا را انتخاب کنید
                    </span>
                    <div
                      className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#F7F7F5] border border-[#111111]/12"
                      role="radiogroup"
                      aria-label="نوع کاربری فضا"
                    >
                      {SPACE_CATEGORIES.map((cat) => {
                        const active = form.spaceCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => handleSpaceSwitch(cat.id)}
                            className={cn(
                              'min-h-[48px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center',
                              active
                                ? 'bg-[#111111] text-white shadow-sm'
                                : 'bg-transparent text-[#555555] hover:text-[#111111]',
                            )}
                          >
                            {cat.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Conditional Sub-options */}
                  <div className="space-y-2.5">
                    <span className="block text-sm font-semibold text-[#111111]">
                      ۲. {activeCategoryObj.subLabel}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeCategoryObj.options.map((opt) => {
                        const checked = form.subType === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, subType: opt }))}
                            className={cn(
                              'min-h-[44px] px-4 py-2.5 rounded-xl text-right text-xs sm:text-sm border transition-colors cursor-pointer flex items-center justify-between gap-2',
                              checked
                                ? 'border-[#F58220] bg-[#F58220]/10 text-[#111111] font-semibold'
                                : 'border-[#111111]/15 bg-white text-[#444444] hover:border-[#111111]/40',
                            )}
                          >
                            <span>{opt}</span>
                            <span
                              className={cn(
                                'h-2.5 w-2.5 rounded-full border shrink-0 transition-colors',
                                checked
                                  ? 'bg-[#F58220] border-[#F58220]'
                                  : 'border-[#111111]/30',
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Contact Details */}
                  <div className="space-y-5 pt-2 border-t border-[#111111]/10">
                    <span className="block text-sm font-semibold text-[#111111]">
                      ۳. مشخصات تماس و جزئیات پروژه
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-[#111111]"
                        >
                          نام و نام خانوادگی <span className="text-[#F58220]">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            const val = e.target.value;
                            setForm((prev) => ({ ...prev, fullName: val }));
                            if (errors.fullName) {
                              setErrors((prev) => ({
                                ...prev,
                                fullName: validateField('fullName', val),
                              }));
                            }
                          }}
                          onBlur={() =>
                            setErrors((prev) => ({
                              ...prev,
                              fullName: validateField('fullName', form.fullName),
                            }))
                          }
                          placeholder="مثال: مهندس رضایی"
                          aria-invalid={Boolean(errors.fullName)}
                          className={cn(
                            'w-full h-11 px-3.5 rounded-xl bg-[#F7F7F5] border text-sm text-[#111111] focus:outline-none focus:bg-white transition-colors',
                            errors.fullName
                              ? 'border-red-500'
                              : 'border-[#111111]/20 focus:border-[#F58220]',
                          )}
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-600">{errors.fullName}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="block text-sm font-medium text-[#111111]">
                          شماره تماس <span className="text-[#F58220]">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          dir="ltr"
                          value={form.phone}
                          onChange={(e) => {
                            const val = e.target.value;
                            setForm((prev) => ({ ...prev, phone: val }));
                            if (errors.phone) {
                              setErrors((prev) => ({
                                ...prev,
                                phone: validateField('phone', val),
                              }));
                            }
                          }}
                          onBlur={() =>
                            setErrors((prev) => ({
                              ...prev,
                              phone: validateField('phone', form.phone),
                            }))
                          }
                          placeholder="0912..."
                          aria-invalid={Boolean(errors.phone)}
                          className={cn(
                            'w-full h-11 px-3.5 rounded-xl bg-[#F7F7F5] border text-sm text-right text-[#111111] focus:outline-none focus:bg-white transition-colors',
                            errors.phone
                              ? 'border-red-500'
                              : 'border-[#111111]/20 focus:border-[#F58220]',
                          )}
                        />
                        {errors.phone && <p className="text-xs text-red-600">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="block text-sm font-medium text-[#111111]">
                          ایمیل (اختیاری)
                        </label>
                        <input
                          id="email"
                          type="email"
                          dir="ltr"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@company.ir"
                          aria-invalid={Boolean(errors.email)}
                          className={cn(
                            'w-full h-11 px-3.5 rounded-xl bg-[#F7F7F5] border text-sm text-right text-[#111111] focus:outline-none focus:bg-white transition-colors',
                            errors.email
                              ? 'border-red-500'
                              : 'border-[#111111]/20 focus:border-[#F58220]',
                          )}
                        />
                        {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="areaEstimate"
                          className="block text-sm font-medium text-[#111111]"
                        >
                          متراژ تقریبی پروژه (اختیاری)
                        </label>
                        <input
                          id="areaEstimate"
                          type="text"
                          value={form.areaEstimate}
                          onChange={(e) => setForm({ ...form, areaEstimate: e.target.value })}
                          placeholder="مثال: ۴۰۰ متر مربع"
                          className="w-full h-11 px-3.5 rounded-xl bg-[#F7F7F5] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#F58220] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="block text-sm font-medium text-[#111111]">
                        شرح پیام و مشخصات فضا <span className="text-[#F58220]">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          const val = e.target.value;
                          setForm((prev) => ({ ...prev, message: val }));
                          if (errors.message) {
                            setErrors((prev) => ({
                              ...prev,
                              message: validateField('message', val),
                            }));
                          }
                        }}
                        placeholder="شرایط زیرسازی، نوع فعالیت فضا یا سوالات فنی خود را بنویسید..."
                        aria-invalid={Boolean(errors.message)}
                        className={cn(
                          'w-full p-3.5 rounded-xl bg-[#F7F7F5] border text-sm text-[#111111] focus:outline-none focus:bg-white transition-colors resize-y',
                          errors.message
                            ? 'border-red-500'
                            : 'border-[#111111]/20 focus:border-[#F58220]',
                        )}
                      />
                      {errors.message && <p className="text-xs text-red-600">{errors.message}</p>}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={status === 'submitting'}
                        className="w-full sm:w-auto"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {status === 'submitting'
                            ? 'در حال بررسی فرم...'
                            : 'ثبت درخواست مشاوره (نمایشی)'}
                        </span>
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
