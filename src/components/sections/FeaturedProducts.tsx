import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PRODUCTS_DATA } from '../../data/products';
import { useGSAPReveal } from '../../hooks/useGSAPAnimations';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ProductCard } from '../products/ProductCard';

export function FeaturedProducts() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGSAPReveal(sectionRef);

  const featured = PRODUCTS_DATA.filter((p) => p.featured).slice(0, 4);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#F7F7F5] text-[#111111]">
      <Container>
        <div className="space-y-12 lg:space-y-16">
          <div data-reveal>
            <SectionHeading
              index="04"
              label="محصولات منتخب (نمونه)"
              title="آشنایی با سیستم‌های برگزیده کاتالوگ"
              description="این بخش صرفاً به منظور معرفی اطلاعاتی محصولات طراحی شده است و تمامی مشخصات قابلیت ویرایش بر اساس دیتاشیت رسمی را دارند."
              action={
                <Button to="/products" variant="secondary" size="md">
                  <span>ورود به کاتالوگ محصولات</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
          </div>

          <div data-reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
