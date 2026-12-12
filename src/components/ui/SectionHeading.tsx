import { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { SectionLabel } from './SectionLabel';

interface SectionHeadingProps {
  index?: string;
  label?: string;
  title: string;
  description?: string;
  theme?: 'light' | 'dark';
  align?: 'start' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  theme = 'light',
  align = 'start',
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        action ? 'lg:flex-row lg:items-end lg:justify-between' : '',
        align === 'center' && !action ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      <div className={cn('space-y-3', align === 'center' && !action ? 'max-w-2xl' : 'max-w-2xl')}>
        {label && <SectionLabel index={index} label={label} theme={theme} />}
        <h2
          className={cn(
            'text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.35] tracking-tight',
            theme === 'dark' ? 'text-white' : 'text-[#111111]',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'text-sm sm:text-base leading-relaxed',
              theme === 'dark' ? 'text-white/72' : 'text-[#555555]',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
