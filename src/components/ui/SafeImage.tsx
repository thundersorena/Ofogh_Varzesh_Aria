import { useState } from 'react';
import { Layers } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className,
  wrapperClassName,
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#101010] text-white/70 p-6 text-center',
          wrapperClassName,
        )}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-7 w-7 text-[#F58220]" aria-hidden="true" />
        <span className="text-xs font-medium text-white/80">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={cn('block', className)}
    />
  );
}
