import { SearchX } from 'lucide-react';
import { ProductItem } from '../../data/products';
import { ProductCard } from './ProductCard';
import { Button } from '../ui/Button';

interface ProductGridProps {
  products: ProductItem[];
  onResetFilters: () => void;
}

export function ProductGrid({ products, onResetFilters }: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="py-16 px-6 rounded-3xl bg-white border border-[#111111]/12 text-center space-y-4">
        <div className="mx-auto h-12 w-12 rounded-2xl flex items-center justify-center border border-[#111111]/15 text-[#777777]">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2 max-w-md mx-auto">
          <h3 className="text-lg font-bold text-[#111111]">محصولی با این مشخصات یافت نشد</h3>
          <p className="text-sm text-[#555555] leading-relaxed">
            عبارت جستجو یا دسته‌بندی انتخاب‌شده را تغییر دهید یا تمامی محصولات کاتالوگ را مشاهده
            کنید.
          </p>
        </div>
        <Button type="button" variant="secondary" size="md" onClick={onResetFilters}>
          نمایش همه محصولات
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
