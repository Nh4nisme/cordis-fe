import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: string;
  leadingIcon?: ReactNode;
  prefix?: ReactNode;
  trailingElement?: ReactNode;
  showPasswordToggle?: boolean;
  helperText?: string;
  error?: string;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    leadingIcon,
    prefix,
    trailingElement,
    showPasswordToggle = false,
    helperText,
    error,
    type = 'text',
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
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const [passwordVisible, setPasswordVisible] = useState(false);

  const isPasswordToggleActive = type === 'password' && showPasswordToggle;
  const resolvedType = isPasswordToggleActive
    ? passwordVisible
      ? 'text'
      : 'password'
    : type;

  const describedByIds = [
    ariaDescribedBy,
    error ? errorId : undefined,
    helperText ? helperId : undefined,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cn('flex w-full flex-col gap-[5px]', containerClassName)}>
      {label ? (
        <label
          htmlFor={inputId}
          className="text-[13px] font-bold leading-5 text-ink"
        >
          {label}
        </label>
      ) : null}

      <div
        className={cn(
          'group flex h-[47px] w-full items-center gap-[10px] rounded-[12px] border bg-selected px-[13px] transition-[border-color,box-shadow,background-color] duration-200 ease-[var(--cordis-ease-out)] motion-reduce:transition-none',
          'focus-within:outline-2 focus-within:outline-transparent',
          error
            ? 'border-error focus-within:border-error focus-within:ring-[3px] focus-within:ring-error/25 cordis-animate-shake'
            : cn(
                'border-border focus-within:border-focus-ring focus-within:ring-[3px] focus-within:ring-focus-ring/25',
                !disabled && 'not-focus-within:hover:border-accent/45',
              ),
          disabled && 'cursor-not-allowed opacity-60',
        )}
      >
        {leadingIcon ? (
          <span
            aria-hidden="true"
            className={cn(
              'flex shrink-0 items-center text-muted transition-colors duration-200 ease-[var(--cordis-ease-out)] motion-reduce:transition-none [&_svg]:h-4 [&_svg]:w-4',
              error ? 'group-focus-within:text-error' : 'group-focus-within:text-accent',
            )}
          >
            {leadingIcon}
          </span>
        ) : null}

        {prefix ? (
          <span className="flex shrink-0 items-center gap-1 text-[14px] font-bold text-accent">
            {prefix}
          </span>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          disabled={disabled}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedByIds || undefined}
          className={cn(
            'cordis-input-autofill min-w-0 flex-1 bg-transparent text-[16px] sm:text-[14px] font-normal leading-5 text-ink outline-none disabled:cursor-not-allowed',
            className,
          )}
          {...props}
        />

        {isPasswordToggleActive ? (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setPasswordVisible((prev) => !prev)}
            aria-label={passwordVisible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            aria-pressed={passwordVisible}
            className="relative after:absolute after:-inset-1.5 after:content-[''] flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-muted transition-[color,background-color,transform,scale] duration-150 ease-[var(--cordis-ease-out)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:enabled:active:scale-100 enabled:hover:bg-surface/60 enabled:hover:text-ink enabled:active:scale-[0.92] focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-2 focus-visible:ring-focus-ring cursor-pointer disabled:cursor-not-allowed"
          >
            {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        ) : trailingElement ? (
          <span className="flex shrink-0 items-center text-muted">{trailingElement}</span>
        ) : null}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-[12px] font-medium leading-[18px] text-error">
          {error}
        </p>
      ) : null}
      {helperText ? (
        <p id={helperId} className="text-[12px] font-normal leading-[18px] text-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});
