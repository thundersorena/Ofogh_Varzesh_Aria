export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  galleryImages: string[];
  features: string[];
  applications: string[];
  technicalSpecifications?: ProductSpecItem[];
  isDemoContent: boolean;
  featured?: boolean;
}

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'prod-01',
    slug: 'pro-court-pvc-series',
    name: 'سیستم کفپوش سالنی PVC مدل نمونه ۱',
    categorySlug: 'sports-flooring',
    categoryName: 'کفپوش ورزشی',
    shortDescription:
      'ساختار چندلایه با فوم جذب ضربه و لایه رویه مقاوم برای سالن‌های ورزشی سرپوشیده (محصول نمونه کاتالوگ).',
    fullDescription:
      'این محصول به عنوان نمونه ساختار کاتالوگ برای معرفی کفپوش‌های رولی PVC سالن‌های چندمنظوره طراحی شده است. ساختار چندلایه این نوع سیستم‌ها امکان ترکیب پایداری ابعادی، اصطکاک کنترل‌شده و نظافت آسان را فراهم می‌کند. تمامی اطلاعات فنی و عنوان مدل جهت جایگزینی با مشخصات واقعی مجموعه آماده ویرایش است.',
    mainImage: '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
    galleryImages: [
      '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
      '/src/assets/images/hero_sports_arena_1797060585103.jpg',
      '/src/assets/images/about_material_samples_1797060584994.jpg',
    ],
    features: [
      'لایه سطحی با ضریب اصطکاک متعادل برای تغییر جهت سریع ورزشکاران',
      'زیرلایه فوم‌دار جهت کمک به جذب ضربه و کاهش خستگی مفاصل',
      'نصب به صورت رولی با درزجوش حرارتی یکپارچه',
      'امکان اجرای خط‌کشی استاندارد رشته‌های مختلف ورزشی',
    ],
    applications: [
      'سالن‌های چندمنظوره سرپوشیده',
      'زمین‌های بسکتبال، والیبال و بدمینتون',
      'مجموعه‌های ورزشی دانشگاهی و سازمانی',
    ],
    technicalSpecifications: [
      { label: 'ساختار نمونه', value: 'چندلایه PVC با لایه فوم پشتی [نمونه]' },
      { label: 'نوع عرضه', value: 'رولی [قابل ویرایش]' },
      { label: 'پوشش سطحی', value: 'لایه محافظ مات [قابل ویرایش]' },
      { label: 'وضعیت مشخصات', value: 'اطلاعات فنی دقیق بر اساس دیتاشیت رسمی تکمیل می‌شود' },
    ],
    isDemoContent: true,
    featured: true,
  },
  {
    id: 'prod-02',
    slug: 'heavy-duty-granule-tile',
    name: 'تایل گرانولی متراکم EPDM مدل نمونه ۲',
    categorySlug: 'granule-flooring',
    categoryName: 'کفپوش گرانولی',
    shortDescription:
      'تایل‌های ضربه‌گیر و عایق صدا ویژه باشگاه‌های بدنسازی و بخش‌های وزنه‌برداری (محصول نمونه کاتالوگ).',
    fullDescription:
      'تایل گرانولی نمونه برای معرفی راهکارهای کفپوش فضاهای بدنسازی، تمرینات قدرتی و کراس‌فیت در نظر گرفته شده است. تراکم بالا و ترکیب گرانول‌های لاستیکی به محافظت از زیرساخت بتنی و کاهش انتقال لرزش و صدا کمک می‌کند.',
    mainImage: '/src/assets/images/flooring_rubber_granule_1797060586268.jpg',
    galleryImages: [
      '/src/assets/images/flooring_rubber_granule_1797060586268.jpg',
      '/src/assets/images/about_material_samples_1797060584994.jpg',
    ],
    features: [
      'مقاومت بالا در برابر ضربه مستقیم وزنه‌ها و تجهیزات بدنسازی',
      'بافت سطحی غیرلغزنده حتی در شرایط رطوبت محیطی',
      'کاهش محسوس صدای برخورد و انتقال ارتعاش به طبقات زیرین',
      'ابعاد مدولار با قابلیت تعویض آسان در نقاط پرتردد',
    ],
    applications: [
      'باشگاه‌های بدنسازی و فیتنس',
      'بخش‌های وزنه‌برداری و کراس‌فیت',
      'مسیرهای تردد با نیاز به جذب ضربه',
    ],
    technicalSpecifications: [
      { label: 'نوع متریال', value: 'گرانول لاستیکی / EPDM [نمونه]' },
      { label: 'فرم مدولار', value: 'تایل لبه‌پخ یا پازلی [قابل ویرایش]' },
      { label: 'بافت سطح', value: 'مات ضدلغزش [نمونه]' },
      { label: 'وضعیت مشخصات', value: 'ضخامت و دانسیته بر اساس کاتالوگ رسمی ثبت می‌شود' },
    ],
    isDemoContent: true,
    featured: true,
  },
  {
    id: 'prod-03',
    slug: 'outdoor-acrylic-court-system',
    name: 'سیستم کفپوش آکریلیک فضای باز مدل نمونه ۳',
    categorySlug: 'outdoor-flooring',
    categoryName: 'کفپوش فضای باز',
    shortDescription:
      'سیستم لایه‌ای مقاوم در برابر اشعه خورشید و شرایط جوی متغیر برای زمین‌های روباز (محصول نمونه کاتالوگ).',
    fullDescription:
      'این سیستم نمونه، نماینده راهکارهای کفپوش فضای باز برای زمین‌های تنیس، بسکتبال روباز و محوطه‌های ورزشی عمومی است. فرمولاسیون این دسته از کفپوش‌ها بر پایداری رنگ، زهکشی مناسب سطح زیرین و زبری کنترل‌شده تمرکز دارد.',
    mainImage: '/src/assets/images/flooring_outdoor_court_1797060586362.jpg',
    galleryImages: [
      '/src/assets/images/flooring_outdoor_court_1797060586362.jpg',
      '/src/assets/images/about_material_samples_1797060584994.jpg',
    ],
    features: [
      'مقاومت مناسب در برابر تابش مستقیم آفتاب و تغییرات دمایی',
      'زبری مهندسی‌شده برای کنترل سرعت توپ و جلوگیری از لغزش',
      'تنوع رنگی مناسب جهت تفکیک محدوده‌های بازی و حاشیه',
      'اجرای یکپارچه بدون درز بر روی بستر آسفالت یا بتن آماده',
    ],
    applications: [
      'زمین‌های تنیس و بسکتبال روباز',
      'محوطه‌های ورزشی پارک‌ها و مجتمع‌های مسکونی',
      'حیاط مدارس و فضاهای تفریحی روباز',
    ],
    technicalSpecifications: [
      { label: 'نوع سیستم', value: 'پوشش چندلایه فضای باز [نمونه]' },
      { label: 'بستر اجرا', value: 'بتن یا آسفالت تراز شده [قابل ویرایش]' },
      { label: 'مقاومت محیطی', value: 'پایدار در برابر UV و رطوبت [نمونه]' },
    ],
    isDemoContent: true,
    featured: true,
  },
  {
    id: 'prod-04',
    slug: 'industrial-seamless-epoxy',
    name: 'کفپوش یکپارچه صنعتی اپوکسی/پلی‌یورتان مدل نمونه ۴',
    categorySlug: 'industrial-flooring',
    categoryName: 'کفپوش صنعتی',
    shortDescription:
      'روکش رزینی یکپارچه با مقاومت مکانیکی و شیمیایی بالا برای سوله‌ها و فضاهای فنی (محصول نمونه کاتالوگ).',
    fullDescription:
      'این محصول نمونه به منظور نمایش راهکارهای کفپوش صنعتی در سوله‌های تولید، انبارهای لجستیک، آزمایشگاه‌ها و پارکینگ‌های طبقاتی ارائه شده است. سطح یکپارچه و بدون درز، نظافت صنعتی و تحمل تردد لیفتراک و ماشین‌آلات را تسهیل می‌کند.',
    mainImage: '/src/assets/images/flooring_industrial_epoxy_1797060587191.jpg',
    galleryImages: [
      '/src/assets/images/flooring_industrial_epoxy_1797060587191.jpg',
      '/src/assets/images/about_material_samples_1797060584994.jpg',
    ],
    features: [
      'سطح کاملاً یکپارچه، بدون درز و نفوذناپذیر در برابر گردوغبار',
      'مقاومت مکانیکی مناسب در برابر سایش و بارهای استاتیک و دینامیک',
      'امکان اجرای خط‌کشی ایمنی و مسیرهای حرکت صنعتی',
      'نگهداری و شستشوی سریع با تجهیزات نظافت صنعتی',
    ],
    applications: [
      'کارخانه‌ها و سالن‌های تولید',
      'انبارها و مراکز توزیع و لجستیک',
      'فضاهای فنی و پارکینگ‌های مهندسی',
    ],
    technicalSpecifications: [
      { label: 'پایه متریال', value: 'رزین صنعتی یکپارچه [نمونه]' },
      { label: 'نمای سطح', value: 'ساتن‌مات یا براق صنعتی [قابل ویرایش]' },
      { label: 'وضعیت مشخصات', value: 'ضخامت بر حسب کاربری پروژه تعیین می‌شود' },
    ],
    isDemoContent: true,
    featured: true,
  },
  {
    id: 'prod-05',
    slug: 'rubber-roll-athletic-track',
    name: 'رول کفپوش لاستیکی ورزشی مدل نمونه ۵',
    categorySlug: 'rubber-flooring',
    categoryName: 'کفپوش لاستیکی',
    shortDescription:
      'رول لاستیکی با تراکم یکنواخت برای فضاهای تمرین فانکشنال و سالن‌های چندمنظوره (محصول نمونه کاتالوگ).',
    fullDescription:
      'کفپوش لاستیکی رولی به عنوان نمونه کاتالوگ برای فضاهایی که نیازمند حداقل درز سطحی و مقاومت بالا در برابر کشش و سایش هستند معرفی شده است. این ساختار برای مسیرهای دویدن سرعتی داخل سالن و نواحی تمرین گروهی کاربرد دارد.',
    mainImage: '/src/assets/images/about_material_samples_1797060584994.jpg',
    galleryImages: [
      '/src/assets/images/about_material_samples_1797060584994.jpg',
      '/src/assets/images/flooring_rubber_granule_1797060586268.jpg',
    ],
    features: [
      'تراکم سطحی یکنواخت با حداقل تعداد درز پس از نصب',
      'مقاومت مناسب در برابر حرکت سورتمه‌های تمرینی و تجهیزات متحرک',
      'عایق صوتی و حرارتی مناسب در فضاهای سرپوشیده',
    ],
    applications: [
      'باشگاه‌های تمرینات عملکردی (فانکشنال)',
      'پیست‌های تمرین سرعتی سرپوشیده',
      'فضاهای ورزشی مدارس و مراکز آموزشی',
    ],
    technicalSpecifications: [
      { label: 'فرم ارائه', value: 'رولی [نمونه قابل ویرایش]' },
      { label: 'ضخامت', value: 'متغیر بر اساس کاربری [نمونه]' },
    ],
    isDemoContent: true,
    featured: false,
  },
  {
    id: 'prod-06',
    slug: 'arena-modular-sport-surface',
    name: 'سیستم کفپوش سالن‌های مسابقه‌ای مدل نمونه ۶',
    categorySlug: 'sports-hall-flooring',
    categoryName: 'کفپوش سالن‌های ورزشی',
    shortDescription:
      'راهکار تخصصی پوشش کف سالن‌های بزرگ ورزشی با تمرکز بر دوام و استاندارد بازگشت توپ (محصول نمونه کاتالوگ).',
    fullDescription:
      'این مدل نمونه، نمایش‌دهنده راهکارهای یکپارچه برای سالن‌های ورزشی بزرگ است که در آن‌ها یکنواختی سطح، دوام طولانی‌مدت در رویدادهای پرتردد و کنتراست بصری خطوط بازی اهمیت بالایی دارد.',
    mainImage: '/src/assets/images/hero_sports_arena_1797060585103.jpg',
    galleryImages: [
      '/src/assets/images/hero_sports_arena_1797060585103.jpg',
      '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
    ],
    features: [
      'طراحی بصری مات جهت جلوگیری از خیرگی نور در تصویربرداری و مسابقات',
      'یکنواختی ارتجاعی در تمام سطح زمین بازی',
      'دوام بالا در برابر تردد مداوم و چیدمان تجهیزات سالنی',
    ],
    applications: [
      'سالن‌های ورزشی بزرگ و استادیوم‌های سرپوشیده',
      'مراکز تمرین تیم‌های ورزشی',
      'سالن‌های برگزاری رویدادهای چندرشته‌ای',
    ],
    isDemoContent: true,
    featured: false,
  },
  {
    id: 'prod-07',
    slug: 'commercial-architectural-pvc',
    name: 'کفپوش PVC همگن فضاهای تجاری و اداری مدل نمونه ۷',
    categorySlug: 'pvc-flooring',
    categoryName: 'کفپوش PVC',
    shortDescription:
      'پوشش رولی پرتردد با طراحی مینیمال و نگهداری آسان برای فضاهای اداری و عمومی (محصول نمونه کاتالوگ).',
    fullDescription:
      'نمونه کفپوش PVC همگن جهت فضاهای تجاری، راهروهای پرتردد، مراکز آموزشی و فضاهای عمومی طراحی شده است که علاوه بر دوام بالا، هماهنگی بصری با معماری داخلی مدرن دارد.',
    mainImage: '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
    galleryImages: [
      '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
      '/src/assets/images/flooring_industrial_epoxy_1797060587191.jpg',
    ],
    features: [
      'مقاومت بالا در برابر سایش در محیط‌های پرتردد',
      'سطح بهداشتی با قابلیت شستشوی مداوم',
      'تنوع طیف رنگی خنثی و معماری برای هماهنگی با فضا',
    ],
    applications: [
      'فضاهای اداری و تجاری مدرن',
      'راه‌روها و فضاهای عمومی پرتردد',
      'مراکز آموزشی و درمانی',
    ],
    isDemoContent: true,
    featured: false,
  },
];
