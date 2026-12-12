import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import { PageMeta } from '../components/ui/PageMeta';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { ProductGallery } from '../components/products/ProductGallery';
import { ProductCard } from '../components/products/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="pt-36 pb-24 bg-[#F7F7F5] text-[#111111]">
        <Container>
          <div className="max-w-lg mx-auto rounded-3xl bg-white border border-[#111111]/12 p-10 text-center space-y-5">
            <h1 className="text-2xl font-bold">محصول مورد نظر یافت نشد</h1>
            <p className="text-sm text-[#555555] leading-relaxed">
              ممکن است نشانی محصول تغییر کرده باشد یا در کاتالوگ نمونه موجود نباشد.
            </p>
            <Button to="/products" variant="primary" size="md">
              بازگشت به کاتالوگ محصولات
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  const relatedProducts = PRODUCTS_DATA.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#F7F7F5] text-[#111111]">
      <PageMeta
        title={`${product.name} | افق ورزش آریا`}
        description={product.shortDescription}
      />

      {/* Top Dark Breadcrumb Bar */}
      <section className="pt-28 pb-10 bg-[#101010] text-white border-b border-white/10">
        <Container>
          <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-xs text-white/60">
            <Link to="/" className="hover:text-[#F58220] transition-colors">
              صفحه اصلی
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-[#F58220] transition-colors">
              محصولات
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/products?category=${product.categorySlug}`}
              className="hover:text-[#F58220] transition-colors"
            >
              {product.categoryName}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{product.name}</span>
          </nav>
        </Container>
      </section>

      {/* Main Product Details */}
      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6">
              <ProductGallery images={product.galleryImages} productName={product.name} />
            </div>

            {/* Info Column */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4 pb-6 border-b border-[#111111]/12">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777]">
                  <span className="font-semibold text-[#F58220]">{product.categoryName}</span>
                  {product.isDemoContent && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>محتوای نمونه کاتالوگ (قابل ویرایش)</span>
                    </>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-[1.3] text-[#111111]">
                  {product.name}
                </h1>

                <p className="text-base text-[#444444] leading-relaxed">
                  {product.fullDescription}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#111111]">ویژگی‌های کلیدی (ساختار نمونه)</h2>
                <ul className="space-y-3">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-[#333333]">
                      <Check className="h-4 w-4 text-[#F58220] shrink-0 mt-1" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Applications */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#111111]">کاربردهای متداول</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.applications.map((app) => (
                    <div
                      key={app}
                      className="p-3 rounded-xl bg-white border border-[#111111]/10 text-xs sm:text-sm text-[#333333]"
                    >
                      {app}
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Technical Specifications Table */}
              {product.technicalSpecifications && product.technicalSpecifications.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-[#111111]">مشخصات فنی (جدول نمونه)</h2>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#111111]/12 divide-y divide-[#111111]/10 overflow-hidden">
                    {product.technicalSpecifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-4 text-sm"
                      >
                        <span className="sm:col-span-5 font-medium text-[#555555]">
                          {spec.label}
                        </span>
                        <span className="sm:col-span-7 font-semibold text-[#111111] tabular-nums">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="flex items-start gap-2 text-xs text-[#777777]">
                    <Info className="h-4 w-4 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      مقادیر دقیق آزمایشگاهی و ضخامت‌های قابل عرضه پس از تایید دیتاشیت نهایی در
                      این جدول جایگزین می‌شوند.
                    </span>
                  </p>
                </div>
              )}

              {/* Primary Corporate Conversion Action (No Cart / No Price) */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  variant="primary"
                  size="lg"
                >
                  <span>درخواست اطلاعات بیشتر</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/products" variant="outline-dark" size="lg">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span>بازگشت به محصولات</span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#111111]/10">
        <Container>
          <div className="space-y-10">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#111111]">
                سایر محصولات پیشنهادی کاتالوگ
              </h2>
              <Link
                to="/products"
                className="text-xs sm:text-sm font-medium text-[#F58220] hover:underline"
              >
                مشاهده همه
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
