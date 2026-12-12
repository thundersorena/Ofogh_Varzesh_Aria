import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS_DATA } from '../data/products';
import { PageMeta } from '../components/ui/PageMeta';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ProductFilters } from '../components/products/ProductFilters';
import { ProductGrid } from '../components/products/ProductGrid';
import { FinalCTA } from '../components/sections/FinalCTA';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: slug }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS_DATA.filter((product) => {
      const matchesCat =
        selectedCategory === 'all' || product.categorySlug === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleReset = () => {
    setSearchQuery('');
    handleCategoryChange('all');
  };

  return (
    <div>
      <PageMeta
        title="محصولات و راهکارهای کفپوش | افق ورزش آریا"
        description="کاتالوگ نمونه محصولات کفپوش ورزشی، گرانولی، لاستیکی، PVC، فضای باز و صنعتی افق ورزش آریا."
      />

      {/* Catalog Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-[#101010] text-white border-b border-white/10 arch-grid-dark">
        <Container>
          <div className="max-w-3xl space-y-5">
            <SectionLabel label="کاتالوگ تخصصی محصولات (نمونه قابل ویرایش)" theme="dark" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.25] text-white">
              راهکارهای کفپوش برای کاربری‌های ورزشی، تجاری و صنعتی
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed">
              این بخش به عنوان کاتالوگ معرفی محصولات طراحی شده است. می‌توانید محصولات نمونه را بر
              اساس دسته‌بندی یا نام جستجو کرده و جزئیات ساختاری هر سیستم را بررسی نمایید.
            </p>
          </div>
        </Container>
      </section>

      {/* Catalog Filters & Grid */}
      <section className="py-14 lg:py-20 bg-[#F7F7F5] text-[#111111]">
        <Container>
          <div className="space-y-10">
            <ProductFilters
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              onCategoryChange={handleCategoryChange}
              onSearchChange={setSearchQuery}
              totalCount={filteredProducts.length}
            />

            <ProductGrid products={filteredProducts} onResetFilters={handleReset} />
          </div>
        </Container>
      </section>

      <FinalCTA
        title="برای انتخاب دقیق‌تر سیستم کفپوش پروژه خود به راهنمایی نیاز دارید؟"
        description="اطلاعات فضای مورد نظر خود را با ما در میان بگذارید تا کارشناسان افق ورزش آریا گزینه‌های متناسب را بررسی کنند."
      />
    </div>
  );
}
