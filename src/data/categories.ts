export interface FlooringCategory {
  id: string;
  slug: string;
  name: string;
  englishLabel: string;
  shortDescription: string;
  image: string;
  sampleCode: string;
  isSampleCategory: boolean;
}

export const FLOORING_CATEGORIES: FlooringCategory[] = [
  {
    id: 'cat-sports',
    slug: 'sports-flooring',
    name: 'کفپوش ورزشی',
    englishLabel: 'Sports Systems',
    shortDescription:
      'پوشش‌های چندلایه با تمرکز بر جذب ضربه، بازگشت انرژی استاندارد و ایمنی مفاصل در فعالیت‌های حرفه‌ای.',
    image: '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
    sampleCode: '01',
    isSampleCategory: true,
  },
  {
    id: 'cat-granule',
    slug: 'granule-flooring',
    name: 'کفپوش گرانولی',
    englishLabel: 'Granule & EPDM',
    shortDescription:
      'تایل‌ها و رول‌های متراکم با مقاومت بالا در برابر سایش، ضربه وزنه‌ها و تردد مستمر باشگاهی.',
    image: '/src/assets/images/flooring_rubber_granule_1797060586268.jpg',
    sampleCode: '02',
    isSampleCategory: true,
  },
  {
    id: 'cat-rubber',
    slug: 'rubber-flooring',
    name: 'کفپوش لاستیکی',
    englishLabel: 'Rubber Surfaces',
    shortDescription:
      'ساختار منعطف و ضدلغزش مناسب فضاهای تمرینی پرفشار، کراس‌فیت و مسیرهای پرتردد.',
    image: '/src/assets/images/about_material_samples_1797060584994.jpg',
    sampleCode: '03',
    isSampleCategory: true,
  },
  {
    id: 'cat-pvc',
    slug: 'pvc-flooring',
    name: 'کفپوش PVC',
    englishLabel: 'Architectural PVC',
    shortDescription:
      'پوشش‌های رولی یکپارچه با لایه محافظ سطحی، نظافت آسان و پایداری ابعادی برای سالن‌ها و فضاهای تجاری.',
    image: '/src/assets/images/flooring_sports_pvc_1797060585842.jpg',
    sampleCode: '04',
    isSampleCategory: true,
  },
  {
    id: 'cat-outdoor',
    slug: 'outdoor-flooring',
    name: 'کفپوش فضای باز',
    englishLabel: 'Outdoor Courts',
    shortDescription:
      'سیستم‌های مقاوم در برابر تابش UV، تغییرات دمایی و رطوبت برای زمین‌های روباز و محوطه‌های ورزشی.',
    image: '/src/assets/images/flooring_outdoor_court_1797060586362.jpg',
    sampleCode: '05',
    isSampleCategory: true,
  },
  {
    id: 'cat-industrial',
    slug: 'industrial-flooring',
    name: 'کفپوش صنعتی',
    englishLabel: 'Industrial & Epoxy',
    shortDescription:
      'روکش‌های یکپارچه مهندسی‌شده برای تحمل بارهای سنگین، مقاومت شیمیایی و سهولت نگهداری در سوله‌ها.',
    image: '/src/assets/images/flooring_industrial_epoxy_1797060587191.jpg',
    sampleCode: '06',
    isSampleCategory: true,
  },
  {
    id: 'cat-arenas',
    slug: 'sports-hall-flooring',
    name: 'کفپوش سالن‌های ورزشی',
    englishLabel: 'Multi-Sport Arenas',
    shortDescription:
      'راهکارهای تخصصی برای سالن‌های چندمنظوره، زمین‌های بسکتبال، والیبال، فوتسال و هندبال.',
    image: '/src/assets/images/hero_sports_arena_1797060585103.jpg',
    sampleCode: '07',
    isSampleCategory: true,
  },
];
