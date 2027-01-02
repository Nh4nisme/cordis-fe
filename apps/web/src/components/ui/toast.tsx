import {
  useCallback,
  useEffect,
  useRef,
  type FocusEvent,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Check, CircleAlert, Info, X } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ToastTone = 'info' | 'success' | 'error';

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  tone?: ToastTone;
  message: string;
  onClose?: () => void;
  /**
   * Auto-dismiss duration in ms for non-error toasts.
   * Error toasts stay visible until manually closed per design spec.
   */
  autoDismissMs?: number;
}

const TONE_META: Record<
  ToastTone,
  {
    icon: typeof Info;
    iconClass: string;
    role: 'status' | 'alert';
    live: 'polite' | 'assertive';
  }
> = {
  info: {
    icon: Info,
    iconClass: 'text-info',
    role: 'status',
    live: 'polite',
  },
  success: {
    icon: Check,
    iconClass: 'text-success',
    role: 'status',
    live: 'polite',
  },
  error: {
    icon: CircleAlert,
    iconClass: 'text-error',
    role: 'alert',
    live: 'assertive',
  },
};

export function Toast({
  tone = 'info',
  message,
  onClose,
  autoDismissMs,
  className,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}: ToastProps) {
  const onCloseRef = useRef(onClose);
  const timerRef = useRef<number | null>(null);
  const remainingRef = useRef<number>(autoDismissMs ?? 0);
  const startedAtRef = useRef<number | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const canAutoDismiss =
    tone !== 'error' &&
    typeof autoDismissMs === 'number' &&
    autoDismissMs > 0 &&
    Boolean(onClose);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleTimer = useCallback(() => {
    if (!canAutoDismiss || pausedRef.current) return;
    clearTimer();
    const wait = Math.max(0, remainingRef.current);
    startedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onCloseRef.current?.();
    }, wait);
  }, [canAutoDismiss, clearTimer]);

  const pauseTimer = useCallback(() => {
    if (!canAutoDismiss || pausedRef.current) return;
    pausedRef.current = true;
    if (startedAtRef.current !== null) {
      remainingRef.current = Math.max(
        0,
        remainingRef.current - (Date.now() - startedAtRef.current),
      );
      startedAtRef.current = null;
    }
    clearTimer();
  }, [canAutoDismiss, clearTimer]);

  const resumeTimer = useCallback(() => {
    if (!canAutoDismiss || !pausedRef.current) return;
    pausedRef.current = false;
    scheduleTimer();
  }, [canAutoDismiss, scheduleTimer]);

  useEffect(() => {
    if (!canAutoDismiss) {
      clearTimer();
      return;
    }
    remainingRef.current = autoDismissMs;
    pausedRef.current = false;
    scheduleTimer();
    return clearTimer;
  }, [canAutoDismiss, autoDismissMs, scheduleTimer, clearTimer]);

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    pauseTimer();
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    resumeTimer();
    onMouseLeave?.(e);
  };

  const handleFocus = (e: FocusEvent<HTMLDivElement>) => {
    pauseTimer();
    onFocus?.(e);
  };

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      resumeTimer();
    }
    onBlur?.(e);
  };

  const { icon: Icon, iconClass, role, live } = TONE_META[tone];

  return (
    <div
      {...props}
      role={props.role ?? role}
      aria-live={props['aria-live'] ?? live}
      aria-atomic="true"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn(
        'cordis-animate-toast-in flex min-h-[44px] w-full max-w-[380px] items-center justify-between gap-3 rounded-[12px] border border-border bg-surface px-4 py-2.5 text-ink',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Icon aria-hidden="true" className={cn('h-[18px] w-[18px] shrink-0', iconClass)} />
        <p className="text-[14px] font-semibold leading-5 text-ink break-words">
          {message}
        </p>
      </div>

      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông báo"
          className={cn(
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-muted cursor-pointer',
            'transition-[background-color,color,transform,scale] duration-150 ease-[var(--cordis-ease-out)] motion-reduce:transition-none motion-reduce:transform-none',
            'enabled:hover:bg-selected/75 enabled:hover:text-ink motion-safe:enabled:active:scale-[0.92]',
            'focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-2 focus-visible:ring-focus-ring',
            'disabled:cursor-not-allowed disabled:opacity-45',
          )}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export function ToastRegion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="region"
      aria-label="Thông báo"
      aria-live="polite"
      aria-relevant="additions text"
      className={cn(
        'fixed right-4 bottom-4 z-50 flex flex-col gap-3 [&>*]:shadow-[var(--cordis-shadow-card)]',
        className,
      )}
    >
      {children}
    </div>
  );
}
