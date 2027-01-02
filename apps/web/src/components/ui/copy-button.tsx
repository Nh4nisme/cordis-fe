import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
} from 'react';
import { Copy } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface CopyButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  value: string;
  label?: string;
  copiedLabel?: string;
  resetMs?: number;
  iconOnly?: boolean;
  onCopied?: () => void;
}

export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
  function CopyButton(
    {
      value,
      label = 'Sao chép',
      copiedLabel = 'Đã sao chép',
      resetMs = 1800,
      iconOnly = false,
      onCopied,
      onClick,
      disabled,
      type = 'button',
      'aria-label': ariaLabel,
      title,
      className,
      ...props
    },
    ref,
  ) {
    const [copied, setCopied] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (timerRef.current !== null) {
          clearTimeout(timerRef.current);
        }
      };
    }, []);

    async function handleClick(event: MouseEvent<HTMLButtonElement>) {
      onClick?.(event);
      if (event.defaultPrevented || disabled) {
        return;
      }

      try {
        if (
          typeof navigator === 'undefined' ||
          !navigator.clipboard?.writeText
        ) {
          return;
        }
        await navigator.clipboard.writeText(value);
        setCopied(true);
        onCopied?.();

        if (timerRef.current !== null) {
          clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, resetMs);
      } catch {
        // Ignore clipboard errors (e.g. insecure context or denied permission)
      }
    }

    const activeText = copied ? copiedLabel : label;

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-label={ariaLabel ?? (iconOnly ? activeText : undefined)}
        title={title ?? (iconOnly ? activeText : undefined)}
        onClick={handleClick}
        className={cn(
          'inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-[10px] border border-border bg-surface text-[13px] font-semibold leading-5 text-ink select-none cursor-pointer',
          iconOnly ? 'min-w-[36px] px-2' : 'px-3',
          'transition-[background-color,border-color,color,transform,scale] duration-200 ease-[var(--cordis-ease-out)] motion-reduce:transition-none motion-reduce:transform-none',
          'enabled:hover:bg-selected/70 enabled:hover:border-accent/40 motion-safe:enabled:active:scale-[0.95]',
          'focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-[3px] focus-visible:ring-focus-ring',
          'disabled:cursor-not-allowed disabled:opacity-55',
          className,
        )}
        {...props}
      >
        {copied ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-4 w-4 shrink-0 text-success"
          >
            <path
              d="M3.25 8.5 6.5 11.75 12.75 4.75"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="cordis-animate-check-draw"
            />
          </svg>
        ) : (
          <Copy
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-muted"
          />
        )}
        {iconOnly ? null : <span>{activeText}</span>}
        <span className="sr-only" aria-live="polite">
          {copied ? copiedLabel : ''}
        </span>
      </button>
    );
  },
);
