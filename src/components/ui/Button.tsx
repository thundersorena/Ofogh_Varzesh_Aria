import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, useRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useMagneticButton } from '../../hooks/useGSAPAnimations';

type ButtonVariant = 'primary' | 'secondary' | 'outline-dark' | 'outline-light' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'>;

type NativeButtonProps = BaseProps & {
  to?: never;
  href?: never;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

type ExternalButtonProps = BaseProps & {
  href: string;
  to?: never;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'>;

export type ButtonProps = LinkButtonProps | NativeButtonProps | ExternalButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#F58220] text-[#111111] hover:bg-[#DC6D10] hover:text-white border border-transparent font-semibold',
  secondary:
    'bg-[#111111] text-white hover:bg-[#1A1A1A] border border-transparent font-medium',
  'outline-dark':
    'bg-transparent text-[#111111] border border-[#111111]/25 hover:border-[#F58220] hover:text-[#F58220] font-medium',
  'outline-light':
    'bg-transparent text-white border border-white/25 hover:border-[#F58220] hover:text-[#F58220] font-medium',
  ghost:
    'bg-transparent text-current hover:text-[#F58220] border border-transparent font-medium',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs sm:text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-sm sm:text-base',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', magnetic = true, children, className } = props;
  const elRef = useRef<HTMLElement | null>(null);
  useMagneticButton(elRef, magnetic && variant !== 'ghost');

  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed will-change-transform',
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if ('to' in props && props.to !== undefined) {
    const { to, variant: _v, size: _s, magnetic: _m, className: _c, children: _ch, ...rest } =
      props;
    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        to={to}
        className={classes}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { href, variant: _v, size: _s, magnetic: _m, className: _c, children: _ch, ...rest } =
      props;
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, magnetic: _m, className: _c, children: _ch, ...rest } = props;
  return (
    <button ref={elRef as React.RefObject<HTMLButtonElement>} className={classes} {...rest}>
      {children}
    </button>
  );
}
