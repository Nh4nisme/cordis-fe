import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(
  function FilterChip(
    { selected = false, type = 'button', className, children, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        aria-pressed={selected}
        className={cn(
          'inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[12px] border px-4 text-[13px] font-semibold leading-5 select-none cursor-pointer',
          'transition-[background-color,border-color,color,transform,translate,scale,filter,box-shadow] duration-200 ease-[var(--cordis-ease-out)] motion-reduce:transition-none motion-reduce:transform-none',
          'motion-safe:enabled:hover:-translate-y-[0.5px] motion-safe:enabled:active:translate-y-0 motion-safe:enabled:active:scale-[0.96]',
          'focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-[3px] focus-visible:ring-focus-ring',
          'disabled:cursor-not-allowed disabled:opacity-55',
          selected
            ? 'border-border bg-selected text-accent dark:border-accent/60 enabled:hover:brightness-[0.98] dark:enabled:hover:brightness-110'
            : 'border-border bg-surface text-muted enabled:hover:bg-selected/65 enabled:hover:text-ink enabled:hover:border-accent/35',
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
