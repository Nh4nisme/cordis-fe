import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ButtonAppearance = 'primary' | 'secondary';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  sheen?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    appearance = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    sheen = false,
    disabled,
    type = 'button',
    'aria-busy': ariaBusy,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading ? true : ariaBusy}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[12px] font-bold leading-5 select-none cursor-pointer',
        'transition-[background-color,border-color,color,box-shadow,transform,translate,scale] duration-200 ease-[var(--cordis-ease-out)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:enabled:hover:translate-y-0 motion-reduce:enabled:active:scale-100',
        'focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-[3px] focus-visible:ring-focus-ring',
        'disabled:cursor-not-allowed disabled:bg-selected disabled:text-muted disabled:shadow-none dark:disabled:opacity-65',
        'enabled:active:translate-y-0 enabled:active:scale-[0.98]',
        size === 'md' && 'min-h-[44px] px-5 text-[14px]',
        size === 'sm' && 'min-h-[38px] px-4 text-[13px]',
        appearance === 'primary' &&
          'bg-primary text-primary-fg enabled:hover:-translate-y-[1px] enabled:hover:bg-primary-hover enabled:hover:shadow-[var(--cordis-shadow-btn-primary)]',
        sheen && appearance === 'primary' && 'cordis-sheen',
        appearance === 'secondary' &&
          'bg-surface text-accent border border-border enabled:hover:-translate-y-[1px] enabled:hover:bg-selected/70 enabled:hover:border-accent/40 enabled:hover:shadow-[var(--cordis-shadow-btn-secondary)]',
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="h-4 w-4 shrink-0 cordis-animate-spin"
        >
          <circle
            cx="8"
            cy="8"
            r="6"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="2"
          />
          <path
            d="M14 8a6 6 0 0 0-6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ) : null}
      {children}
    </button>
  );
});
