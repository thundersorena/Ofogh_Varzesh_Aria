import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductItem } from '../../data/products';
import { gsap } from '../../lib/animations';
import { prefersReducedMotion } from '../../lib/utils';
import { SafeImage } from '../ui/SafeImage';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const img = card.querySelector<HTMLElement>('img');
    if (!img) return;
    const xTo = gsap.quickTo(img, 'xPercent', { duration: 0.8, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      xTo((((e.clientX - rect.left) / rect.width) - 0.5) * -4.5);
    };
    const onLeave = () => xTo(0);

    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <Link
      ref={cardRef}
      to={`/products/${product.slug}`}
      className="group flex flex-col rounded-2xl bg-white border border-[#111111]/12 hover:border-[#F58220] transition-colors duration-200 overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1A1A]">
        <SafeImage
          src={product.mainImage}
          alt={product.name}
          className="w-full h-full object-cover scale-105 transition-transform duration-500 ease-out group-hover:scale-110"
          wrapperClassName="w-full h-full"
        />
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs text-[#777777]">
            <span className="font-medium text-[#F58220]">{product.categoryName}</span>
            {product.isDemoContent && (
              <>
                <span aria-hidden="true">·</span>
                <span>نمونه کاتالوگ</span>
              </>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-[#F58220] transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-sm text-[#555555] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-4 border-t border-[#111111]/8 flex items-center justify-between text-xs font-semibold text-[#111111] group-hover:text-[#F58220] transition-colors">
          <span>مشاهده جزئیات محصول</span>
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
