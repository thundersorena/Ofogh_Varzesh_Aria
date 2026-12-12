import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Share2 } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { PageMeta } from '../components/ui/PageMeta';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';
import { ArticleContent } from '../components/blog/ArticleContent';
import { BlogCard } from '../components/blog/BlogCard';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-36 pb-24 bg-[#F7F7F5] text-[#111111]">
        <Container>
          <div className="max-w-lg mx-auto rounded-3xl bg-white border border-[#111111]/12 p-10 text-center space-y-5">
            <h1 className="text-2xl font-bold">مقاله مورد نظر یافت نشد</h1>
            <p className="text-sm text-[#555555]">
              نشانی مقاله معتبر نیست یا در فهرست مقالات نمونه وجود ندارد.
            </p>
            <Button to="/blog" variant="primary" size="md">
              بازگشت به مقالات
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F7F7F5] text-[#111111]">
      <PageMeta title={`${article.title} | افق ورزش آریا`} description={article.excerpt} />

      {/* Dark Article Header */}
      <section className="pt-32 pb-14 lg:pt-40 lg:pb-16 bg-[#101010] text-white border-b border-white/10">
        <Container>
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
              <Link to="/blog" className="hover:text-[#F58220] transition-colors">
                مقالات
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#F58220] font-medium">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.datePlaceholder}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.3] text-white">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>
          </div>
        </Container>
      </section>

      {/* Featured Cover & Article Body */}
      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sidebar Table of Contents (Right in RTL) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-2xl bg-white border border-[#111111]/12 p-6 space-y-4">
                <h2 className="text-sm font-bold text-[#111111] pb-3 border-b border-[#111111]/10">
                  فهرست مطالب مقاله
                </h2>
                <nav aria-label="فهرست مطالب" className="space-y-2.5">
                  {article.sections.map((sec, idx) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-start gap-2.5 text-sm text-[#444444] hover:text-[#F58220] transition-colors py-1"
                    >
                      <span className="font-mono text-xs text-[#F58220] tabular-nums mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{sec.heading}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl bg-white border border-[#111111]/12 p-6 space-y-4">
                <p className="text-xs text-[#555555] leading-relaxed">
                  این مقاله به عنوان محتوای نمونه تخصصی در سایت افق ورزش آریا منتشر شده و قابل
                  ویرایش است.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyShare}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full border border-[#111111]/20 text-xs font-medium text-[#111111] hover:border-[#F58220] hover:text-[#F58220] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#F58220]" aria-hidden="true" />
                        <span>نشانی کپی شد</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4" aria-hidden="true" />
                        <span>کپی لینک اشتراک‌گذاری</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <article className="lg:col-span-8 space-y-10">
              <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-[#111111]/12 bg-[#1A1A1A]">
                <SafeImage
                  src={article.coverImage}
                  alt={article.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                  wrapperClassName="w-full h-full"
                />
              </div>

              <div className="rounded-3xl bg-white border border-[#111111]/12 p-6 sm:p-10 lg:p-12">
                <ArticleContent sections={article.sections} />

                <div className="mt-12 pt-8 border-t border-[#111111]/12 flex flex-wrap items-center justify-between gap-4">
                  <Button to="/blog" variant="outline-dark" size="md">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    <span>بازگشت به فهرست مقالات</span>
                  </Button>
                  <Button to="/contact" variant="primary" size="md">
                    <span>مشاوره با کارشناسان</span>
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* Related Articles */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#111111]/10">
        <Container>
          <div className="space-y-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111111]">مقالات مرتبط</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <BlogCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
