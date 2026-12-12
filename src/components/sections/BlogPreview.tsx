import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BLOG_ARTICLES } from '../../data/blog';
import { useGSAPReveal } from '../../hooks/useGSAPAnimations';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { BlogCard } from '../blog/BlogCard';

export function BlogPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  const featuredArticles = BLOG_ARTICLES.filter((a) => a.featured).slice(0, 3);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white text-[#111111] border-t border-[#111111]/10"
    >
      <Container>
        <div className="space-y-12 lg:space-y-16">
          <div data-reveal>
            <SectionHeading
              index="07"
              label="دانش‌نامه و مقالات تخصصی (نمونه)"
              title="مطالب فنی و راهنماهای انتخاب کفپوش"
              description="مقالات تخصصی جهت آشنایی بیشتر با معیارهای انتخاب، نگهداری و زیرسازی سیستم‌های مختلف کفپوش."
              action={
                <Button to="/blog" variant="outline-dark" size="md">
                  <span>مشاهده همه مقالات</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
          </div>

          <div data-reveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
