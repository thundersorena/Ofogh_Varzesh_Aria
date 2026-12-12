import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, SearchX, X } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/blog';
import { cn } from '../lib/utils';
import { PageMeta } from '../components/ui/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { SafeImage } from '../components/ui/SafeImage';
import { Button } from '../components/ui/Button';
import { BlogCard } from '../components/blog/BlogCard';

const PAGE_SIZE = 3;

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('همه مقالات');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const featuredArticle = BLOG_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'همه مقالات' || article.category === selectedCategory;
      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const handleReset = () => {
    setSelectedCategory('همه مقالات');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div>
      <PageMeta
        title="مقالات و دانش‌نامه فنی | افق ورزش آریا"
        description="مقالات تخصصی درباره انتخاب، زیرسازی و نگهداری کفپوش‌های ورزشی، گرانولی، PVC و صنعتی."
      />

      {/* Blog Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-[#101010] text-white border-b border-white/10 arch-grid-dark">
        <Container>
          <div className="max-w-3xl space-y-5">
            <SectionLabel label="نشریه تخصصی و مقالات (نمونه)" theme="dark" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] text-white">
              دانش‌نامه انتخاب و نگهداری سیستم‌های کفپوش
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed">
              بررسی معیارهای فنی، مقایسه متریال‌ها و نکات کاربردی برای معماران، مدیران ورزشی و
              مجریان پروژه‌ها.
            </p>
          </div>
        </Container>
      </section>

      {/* Featured Article Spotlight */}
      {featuredArticle && (
        <section className="py-14 lg:py-16 bg-white border-b border-[#111111]/10">
          <Container>
            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-[#111111]/12 bg-[#F7F7F5] hover:border-[#F58220] transition-colors overflow-hidden"
            >
              <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-[#1A1A1A]">
                <SafeImage
                  src={featuredArticle.coverImage}
                  alt={featuredArticle.title}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  wrapperClassName="w-full h-full"
                />
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777]">
                    <span className="font-semibold text-[#F58220]">مقاله برگزیده</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.readingTime}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] group-hover:text-[#F58220] transition-colors leading-snug">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#111111]/10 inline-flex items-center gap-2 text-sm font-semibold text-[#111111] group-hover:text-[#F58220]">
                  <span>مطالعه کامل مقاله</span>
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* Filter + Search + Grid */}
      <section className="py-14 lg:py-20 bg-[#F7F7F5] text-[#111111]">
        <Container>
          <div className="space-y-10">
            <div className="space-y-6 pb-8 border-b border-[#111111]/12">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="relative w-full lg:max-w-md">
                  <Search
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    placeholder="جستجو در عنوان یا موضوع مقالات..."
                    aria-label="جستجوی مقالات"
                    className="w-full h-11 pr-10 pl-10 rounded-xl bg-white border border-[#111111]/20 text-sm text-[#111111] placeholder:text-[#777777] focus:outline-none focus:border-[#F58220]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="پاک کردن جستجو"
                      className="absolute left-2 top-1/2 -translate-y-1/2 h-7 w-7 inline-flex items-center justify-center text-[#777777] hover:text-[#111111] cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#555555] tabular-nums">
                  تعداد مقالات یافت‌شده:{' '}
                  <span className="font-semibold text-[#111111]">{filteredArticles.length}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="فیلتر موضوع مقالات">
                {BLOG_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={cn(
                        'min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                        active
                          ? 'bg-[#111111] border-[#111111] text-white'
                          : 'bg-white border-[#111111]/15 text-[#444444] hover:border-[#F58220] hover:text-[#111111]',
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {displayedArticles.length === 0 ? (
              <div className="py-16 px-6 rounded-3xl bg-white border border-[#111111]/12 text-center space-y-4">
                <div className="mx-auto h-12 w-12 rounded-2xl flex items-center justify-center border border-[#111111]/15 text-[#777777]">
                  <SearchX className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#111111]">مقاله‌ای یافت نشد</h3>
                <p className="text-sm text-[#555555]">
                  فیلتر یا عبارت جستجوی خود را تغییر دهید.
                </p>
                <Button type="button" variant="secondary" size="md" onClick={handleReset}>
                  نمایش همه مقالات
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedArticles.map((article) => (
                    <BlogCard key={article.id} article={article} />
                  ))}
                </div>

                {hasMore && (
                  <div className="pt-4 flex justify-center">
                    <Button
                      type="button"
                      variant="outline-dark"
                      size="lg"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    >
                      مشاهده مقالات بیشتر
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
