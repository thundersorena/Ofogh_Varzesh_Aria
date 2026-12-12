import { cn } from '../../lib/utils';

interface SectionLabelProps {
  index?: string;
  label: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionLabel({ index, label, theme = 'light', className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium tracking-normal',
        theme === 'dark' ? 'text-white/75' : 'text-[#666666]',
        className,
      )}
    >
      <span
        className="inline-block h-2 w-2 border-[1.5px] border-[#F58220] rotate-45 shrink-0"
        aria-hidden="true"
      />
      {index && (
        <span
          data-badge-spin
          className="inline-block font-mono tabular-nums text-[#F58220] font-semibold"
        >
          {index}
        </span>
      )}
      <span>{label}</span>
    </div>
  );
}
