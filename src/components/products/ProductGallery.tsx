import { useState } from 'react';
import { cn } from '../../lib/utils';
import { SafeImage } from '../ui/SafeImage';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] || images[0];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] rounded-2xl bg-[#1A1A1A] border border-[#111111]/15 overflow-hidden">
        <SafeImage
          src={currentImage}
          alt={`${productName} - تصویر ${activeIndex + 1}`}
          loading="eager"
          className="w-full h-full object-cover"
          wrapperClassName="w-full h-full"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`نمایش تصویر ${idx + 1} از ${productName}`}
                className={cn(
                  'aspect-[4/3] overflow-hidden rounded-xl border transition-colors cursor-pointer bg-[#1A1A1A]',
                  active
                    ? 'border-[#F58220] ring-1 ring-[#F58220]'
                    : 'border-[#111111]/15 opacity-75 hover:opacity-100',
                )}
              >
                <SafeImage
                  src={img}
                  alt={`${productName} بندانگشتی ${idx + 1}`}
                  className="w-full h-full object-cover"
                  wrapperClassName="w-full h-full"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
