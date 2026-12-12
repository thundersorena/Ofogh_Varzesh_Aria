export interface CompanyMilestone {
  id: string;
  stepNumber: string;
  periodPlaceholder: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  showInCompact?: boolean;
}

export const COMPANY_TIMELINE_META = {
  notice:
    'مراحل زیر به عنوان ساختار نمونه تاریخچه مجموعه طراحی شده‌اند و به سادگی از طریق فایل مرکزی داده‌ها قابل ویرایش و جایگزینی با سوابق واقعی شرکت هستند.',
};

export const COMPANY_MILESTONES: CompanyMilestone[] = [
  {
    id: 'milestone-01',
    stepNumber: '۰۱',
    periodPlaceholder: 'مرحله نخست — [سال/دوره قابل ویرایش]',
    title: 'آغاز فعالیت',
    subtitle: 'شکل‌گیری هسته تخصصی تأمین و مشاوره کفپوش',
    description:
      'آغاز مسیر مجموعه افق ورزش آریا با تمرکز بر شناخت دقیق نیازهای فضاهای ورزشی و تجاری، ارزیابی متریال‌های استاندارد و ارائه مشاوره فنی متناسب با کاربری هر پروژه.',
    image: '/src/assets/images/about_material_samples_1797060584994.jpg',
    highlights: [
      'تمرکز بر رویکرد مهندسی در انتخاب پوشش کف',
      'ارزیابی کیفیت و دوام متریال پیش از ارائه به کارفرما',
    ],
    showInCompact: true,
  },
  {
    id: 'milestone-02',
    stepNumber: '۰۲',
    periodPlaceholder: 'مرحله دوم — [سال/دوره قابل ویرایش]',
    title: 'توسعه فعالیت‌ها',
    subtitle: 'گسترش شبکه اجرا و استانداردسازی فرآیندهای فنی',
    description:
      'توسعه توانمندی‌های اجرایی، ارتقای زیرساخت‌های لجستیک و همکاری نزدیک‌تر با مهندسان معمار، پیمانکاران و مدیران مجموعه‌های ورزشی جهت اجرای دقیق و اصولی پروژه‌ها.',
    image: '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
    highlights: [
      'تدوین چک‌لیست‌های بررسی زیرسازی و شرایط محیطی',
      'همراهی با پروژه‌ها از مرحله انتخاب متریال تا اجرا',
    ],
    showInCompact: true,
  },
  {
    id: 'milestone-03',
    stepNumber: '۰۳',
    periodPlaceholder: 'مرحله سوم — [سال/دوره قابل ویرایش]',
    title: 'گسترش سبد محصولات',
    subtitle: 'پوشش‌دهی طیف متنوعی از سیستم‌های ورزشی، تجاری و صنعتی',
    description:
      'افزودن راهکارهای متنوع شامل کفپوش‌های گرانولی، لاستیکی، PVC، پوشش‌های فضای باز و سیستم‌های صنعتی به منظور پاسخگویی یکپارچه به کاربری‌های گوناگون.',
    image: '/src/assets/images/flooring_rubber_granule_1797060586268.jpg',
    highlights: [
      'ارائه راهکارهای مجزا برای فضاهای سرپوشیده و روباز',
      'دسته‌بندی تخصصی محصولات بر اساس سطح فشار و تردد',
    ],
    showInCompact: true,
  },
  {
    id: 'milestone-04',
    stepNumber: '۰۴',
    periodPlaceholder: 'مرحله چهارم — [سال/دوره قابل ویرایش]',
    title: 'توسعه راهکارهای تخصصی',
    subtitle: 'تمرکز بر عملکرد فنی، دوام بلندمدت و مشاوره پروژه‌محور',
    description:
      'تقویت رویکرد راهکارمحور به جای صرفاً عرضه کالا؛ ارائه پیشنهادهای سفارشی بر اساس نوع کاربری فضا، شرایط اقلیمی، بودجه و الزامات نگهداری بلندمدت.',
    image: '/src/assets/images/hero_sports_arena_1797060585103.jpg',
    highlights: [
      'ارائه مشاوره تخصصی برای سالن‌های بزرگ، باشگاه‌ها و سوله‌های صنعتی',
      'پشتیبانی اطلاعاتی در نگهداری و افزایش طول عمر کفپوش',
    ],
    showInCompact: true,
  },
  {
    id: 'milestone-05',
    stepNumber: '۰۵',
    periodPlaceholder: 'مرحله پنجم — [سال/دوره قابل ویرایش]',
    title: 'ارتقای استانداردهای فضاهای فضای باز و صنعتی',
    subtitle: 'گسترش راهکارهای مقاوم در برابر شرایط سخت محیطی',
    description:
      'توسعه سبد سیستم‌های فضای باز و پوشش‌های یکپارچه صنعتی برای پاسخ به نیاز مجموعه‌های تولیدی، لجستیکی و زمین‌های ورزشی روباز با تمرکز بر پایداری در برابر سایش و تغییرات جوی.',
    image: '/src/assets/images/flooring_outdoor_court_1797060586362.jpg',
    highlights: [
      'توجه ویژه به مقاومت UV در پروژه‌های روباز',
      'تامین راهکارهای یکپارچه برای محیط‌های صنعتی پرتردد',
    ],
    showInCompact: false,
  },
  {
    id: 'milestone-06',
    stepNumber: '۰۶',
    periodPlaceholder: 'چشم‌انداز پیش‌رو — [قابل ویرایش]',
    title: 'همراهی پایدار با پروژه‌های حرفه‌ای',
    subtitle: 'تداوم نوآوری و تعهد به کیفیت در معماری فضاهای مدرن',
    description:
      'ادامه مسیر با هدف تبدیل شدن به مرجع قابل اعتماد مهندسان، معماران و سرمایه‌گذاران پروژه‌های ورزشی و صنعتی در انتخاب هوشمندانه و پایدار کفپوش.',
    image: '/src/assets/images/flooring_industrial_epoxy_1797060587191.jpg',
    highlights: [
      'به‌روزرسانی مستمر دانش فنی در حوزه متریال‌های نوین کف',
      'ایجاد تجربه کاربری شفاف و حرفه‌ای برای کارفرمایان',
    ],
    showInCompact: false,
  },
];
