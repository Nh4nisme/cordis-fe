import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  description?: string;
  error?: string;
  containerClassName?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      id,
      label,
      description,
      error,
      disabled,
      className,
      containerClassName,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;

    const describedByIds = [
      ariaDescribedBy,
      description ? descriptionId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={cn('flex flex-col gap-1.5', containerClassName)}>
        <label
          htmlFor={inputId}
          className={cn(
            'group inline-flex items-start gap-2.5 select-none cursor-pointer',
            'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-55',
            !label && !description && 'min-h-[44px] min-w-[44px] items-center justify-center',
            className,
          )}
        >
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={describedByIds || undefined}
            className="peer sr-only"
            {...props}
          />

          <span
            aria-hidden="true"
            className={cn(
              'mt-[1px] inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border bg-selected text-primary-fg',
              'transition-[border-color,background-color,box-shadow,transform,scale] duration-150 ease-[var(--cordis-ease-out)]',
              'motion-reduce:transition-none motion-reduce:transform-none',
              error
                ? 'border-error'
                : 'border-border group-hover:peer-enabled:border-accent/60',
              'group-active:peer-enabled:motion-safe:scale-[0.92]',
              'peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-fg',
              'peer-checked:[&_svg]:scale-100 peer-checked:[&_svg]:opacity-100',
              'peer-checked:group-hover:peer-enabled:border-primary-hover peer-checked:group-hover:peer-enabled:bg-primary-hover',
              'peer-focus-visible:outline-2 peer-focus-visible:outline-transparent peer-focus-visible:ring-[3px] peer-focus-visible:ring-focus-ring',
              'peer-disabled:cursor-not-allowed',
            )}
          >
            <Check
              aria-hidden="true"
              strokeWidth={2.75}
              className={cn(
                'h-3.5 w-3.5 scale-0 opacity-0',
                'transition-[transform,scale,opacity] duration-150 ease-[var(--cordis-ease-out)]',
                'motion-reduce:transition-none motion-reduce:transform-none',
              )}
            />
          </span>

          {label || description ? (
            <span className="flex min-w-0 flex-col gap-0.5">
              {label ? (
                <span className="text-[13px] font-medium leading-5 text-ink">
                  {label}
                </span>
              ) : null}
              {description ? (
                <span
                  id={descriptionId}
                  className="text-[12px] font-normal leading-[18px] text-muted"
                >
                  {description}
                </span>
              ) : null}
            </span>
          ) : null}
        </label>

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="text-[12px] font-medium leading-[18px] text-error"
          >
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
