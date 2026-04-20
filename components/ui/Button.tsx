import { forwardRef } from 'react';
import Link from 'next/link';

type Variant = 'primary' | 'secondary' | 'ghost' | 'accent';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  loading?: boolean;
}

const base =
  'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-[#1B2A4A] text-white hover:bg-[#2C4172] focus-visible:ring-[#1B2A4A]',
  secondary:
    'border border-[#1B2A4A] text-[#1B2A4A] hover:bg-[#1B2A4A] hover:text-white focus-visible:ring-[#1B2A4A]',
  ghost:
    'text-[#1B2A4A] hover:bg-[#F7F3EE] focus-visible:ring-[#1B2A4A]',
  accent:
    'bg-[#C8974A] text-white hover:bg-[#B8843A] focus-visible:ring-[#C8974A]',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm rounded-[4px]',
  md: 'h-11 px-6 text-base rounded-[6px]',
  lg: 'h-13 px-8 text-lg rounded-[8px]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', href, loading, children, className = '', ...props }, ref) => {
    const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} disabled={loading || props.disabled} {...props}>
        {loading ? (
          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
