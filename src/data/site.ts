export interface NavItem {
  label: string;
  href: string;
}

export interface SocialPlaceholder {
  id: string;
  label: string;
  href: string;
  handlePlaceholder: string;
}

export const SITE_CONFIG = {
  brand: {
    fa: 'افق ورزش آریا',
    en: 'OFOGH VARZESH ARIA',
    tagline: 'راهکارهای تخصصی کفپوش برای فضاهای حرفه‌ای',
    shortIntro:
      'افق ورزش آریا به عنوان مجموعه تخصصی در حوزه تأمین و ارائه راهکارهای کفپوش ورزشی، تجاری و صنعتی، بر کیفیت متریال، تناسب کاربری و استانداردهای اجرایی تمرکز دارد.',
  },
  navigation: [
    { label: 'صفحه اصلی', href: '/' },
    { label: 'درباره ما', href: '/about' },
    { label: 'محصولات', href: '/products' },
    { label: 'مقالات', href: '/blog' },
    { label: 'تماس با ما', href: '/contact' },
  ] as NavItem[],
  headerCta: {
    label: 'مشاوره و تماس',
    href: '/contact',
  },
  contactPlaceholders: {
    phone: '[شماره تماس شرکت — قابل ویرایش]',
    email: 'info@[domain-placeholder].ir',
    address: '[نشانی دفتر مرکزی یا نمایشگاه — قابل ویرایش]',
    workingHours: '[ساعات پاسخگویی: شنبه تا چهارشنبه، ۹ تا ۱۷ — نمونه]',
    inquiryNotice:
      'این اطلاعات به عنوان ساختار نمونه قرار داده شده و آماده جایگزینی با اطلاعات رسمی مجموعه است.',
  },
  socialLinks: [
    {
      id: 'instagram',
      label: 'اینستاگرام',
      href: '#social-instagram-placeholder',
      handlePlaceholder: '@ofoghvarzesharia [نمونه]',
    },
    {
      id: 'linkedin',
      label: 'لینکدین',
      href: '#social-linkedin-placeholder',
      handlePlaceholder: 'Ofogh Varzesh Aria [نمونه]',
    },
    {
      id: 'telegram',
      label: 'تلگرام',
      href: '#social-telegram-placeholder',
      handlePlaceholder: '@ofogh_aria_channel [نمونه]',
    },
  ] as SocialPlaceholder[],
  footer: {
    copyright: '© تمامی حقوق متعلق به مجموعه افق ورزش آریا (Ofogh Varzesh Aria) است.',
    placeholderNote: 'محتوای کاتالوگ، مقالات و مشخصات فعلی به صورت ساختار نمونه قابل ویرایش ارائه شده‌اند.',
  },
  seo: {
    defaultTitle: 'افق ورزش آریا | راهکارهای تخصصی کفپوش ورزشی، تجاری و صنعتی',
    defaultDescription:
      'افق ورزش آریا ارائه‌دهنده راهکارهای نوین کفپوش ورزشی، گرانولی، لاستیکی، PVC و صنعتی با تمرکز بر کیفیت، دوام و عملکرد.',
  },
};
