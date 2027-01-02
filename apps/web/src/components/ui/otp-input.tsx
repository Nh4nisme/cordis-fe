import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import { cn } from '@/lib/cn';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (next: string) => void;
  onComplete?: (code: string) => void;
  label?: string;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
}

function sanitizeDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  label,
  error,
  disabled = false,
  autoFocus = false,
  className,
}: OtpInputProps) {
  const safeLength = Math.max(1, Math.floor(length));
  const groupId = useId();
  const errorId = `${groupId}-error`;
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const popTimerRef = useRef<number | null>(null);
  const [poppedIndex, setPoppedIndex] = useState<number | null>(null);

  const digits = sanitizeDigits(value).slice(0, safeLength);
  const cells = Array.from({ length: safeLength }, (_, index) => digits[index] ?? '');

  useEffect(() => {
    if (autoFocus && !disabled) {
      inputRefs.current[0]?.focus();
    }
  }, [autoFocus, disabled]);

  useEffect(() => {
    return () => {
      if (popTimerRef.current !== null) {
        window.clearTimeout(popTimerRef.current);
      }
    };
  }, []);

  const focusCell = (index: number) => {
    const clamped = Math.max(0, Math.min(safeLength - 1, index));
    const el = inputRefs.current[clamped];
    if (el && !el.disabled) {
      el.focus();
      el.select();
    }
  };

  const triggerPop = (index: number) => {
    if (popTimerRef.current !== null) {
      window.clearTimeout(popTimerRef.current);
    }
    setPoppedIndex(index);
    popTimerRef.current = window.setTimeout(() => {
      popTimerRef.current = null;
      setPoppedIndex(null);
    }, 160);
  };

  const commitValue = (nextRaw: string) => {
    const next = sanitizeDigits(nextRaw).slice(0, safeLength);
    onChange(next);
    if (next.length === safeLength && next !== digits) {
      onComplete?.(next);
    }
  };

  const distributeDigits = (startIndex: number, incomingRaw: string) => {
    const incoming = sanitizeDigits(incomingRaw);
    if (!incoming) return;

    // Full OTP autofill/paste always populates from the first cell.
    if (incoming.length >= safeLength || (startIndex === 0 && !digits)) {
      const next = incoming.slice(0, safeLength);
      commitValue(next);
      const lastIndex = Math.min(next.length - 1, safeLength - 1);
      if (lastIndex >= 0) triggerPop(lastIndex);
      focusCell(Math.min(next.length, safeLength - 1));
      return;
    }

    const nextCells = [...cells];
    let lastWritten = startIndex;
    for (
      let offset = 0;
      offset < incoming.length && startIndex + offset < safeLength;
      offset++
    ) {
      nextCells[startIndex + offset] = incoming[offset];
      lastWritten = startIndex + offset;
    }

    const next = nextCells.join('').slice(0, safeLength);
    commitValue(next);
    triggerPop(Math.min(lastWritten, Math.max(0, next.length - 1)));
    focusCell(Math.min(startIndex + incoming.length, safeLength - 1));
  };

  const handleChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const raw = sanitizeDigits(event.target.value);

    if (!raw) {
      if (!cells[index]) return;
      const nextCells = [...cells];
      nextCells[index] = '';
      commitValue(nextCells.join(''));
      return;
    }

    // Handle typing a new digit into a cell that already holds one without prior selection.
    if (raw.length === 2 && cells[index]) {
      const existing = cells[index];
      const replacement =
        raw[0] === existing ? raw[1] : raw[1] === existing ? raw[0] : raw[raw.length - 1];
      const nextCells = [...cells];
      nextCells[index] = replacement;
      const next = nextCells.join('').slice(0, safeLength);
      commitValue(next);
      triggerPop(Math.min(index, Math.max(0, next.length - 1)));
      if (index < safeLength - 1) {
        focusCell(index + 1);
      }
      return;
    }

    if (raw.length > 1) {
      distributeDigits(index, raw);
      return;
    }

    const nextCells = [...cells];
    nextCells[index] = raw;
    const next = nextCells.join('').slice(0, safeLength);
    commitValue(next);
    const writtenIndex = Math.min(index, Math.max(0, next.length - 1));
    triggerPop(writtenIndex);

    if (writtenIndex < safeLength - 1) {
      focusCell(writtenIndex + 1);
    }
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (event.key === 'Backspace') {
      event.preventDefault();
      const nextCells = [...cells];
      if (nextCells[index]) {
        nextCells[index] = '';
        commitValue(nextCells.join(''));
        return;
      }
      if (index > 0) {
        nextCells[index - 1] = '';
        commitValue(nextCells.join(''));
        focusCell(index - 1);
      }
      return;
    }

    if (event.key === 'Delete') {
      if (cells[index]) {
        event.preventDefault();
        const nextCells = [...cells];
        nextCells[index] = '';
        commitValue(nextCells.join(''));
      }
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusCell(index - 1);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusCell(index + 1);
      return;
    }

    if (event.key === 'Home') {
      event.preventDefault();
      focusCell(0);
      return;
    }

    if (event.key === 'End') {
      event.preventDefault();
      focusCell(safeLength - 1);
      return;
    }

    if (
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !event.nativeEvent.isComposing &&
      event.key.length === 1 &&
      !/^\d$/.test(event.key)
    ) {
      event.preventDefault();
    }
  };

  const handlePaste = (index: number, event: ClipboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    event.preventDefault();
    const text = event.clipboardData.getData('text');
    distributeDigits(index, text);
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    event.currentTarget.select();
  };

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={error ? errorId : undefined}
      className={cn('m-0 w-full min-w-0 border-0 p-0', className)}
    >
      <legend
        className={
          label
            ? 'mb-[6px] text-[13px] font-bold leading-5 text-ink'
            : 'sr-only'
        }
      >
        {label ?? 'Mã xác thực OTP'}
      </legend>

      <div className="flex w-full flex-col gap-2">
        <div
          className={cn(
            'flex w-full items-center justify-start gap-2 sm:gap-2.5',
            error && 'cordis-animate-shake',
          )}
        >
          {cells.map((digit, index) => {
            const isFilled = Boolean(digit);
            const isPopped = poppedIndex === index;

            return (
              <div
                key={index}
                className="cordis-animate-fade-up motion-reduce:animate-none! min-w-0 w-full max-w-[68px]"
                style={{ animationDelay: `${index * 45}ms` }}
              >
                <input
                  ref={(node) => {
                    inputRefs.current[index] = node;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  enterKeyHint={index === safeLength - 1 ? 'done' : 'next'}
                  spellCheck={false}
                  autoCorrect="off"
                  autoCapitalize="off"
                  disabled={disabled}
                  value={digit}
                  onChange={(event) => handleChange(index, event)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onPaste={(event) => handlePaste(index, event)}
                  onFocus={handleFocus}
                  aria-label={`Chữ số ${index + 1} / ${safeLength}`}
                  aria-invalid={error ? 'true' : 'false'}
                  aria-describedby={error ? errorId : undefined}
                  className={cn(
                    'cordis-input-autofill h-[52px] min-w-0 w-full rounded-[12px] border bg-selected text-center text-[20px] font-bold tabular-nums text-ink caret-primary selection:bg-primary/20',
                    'transition-[border-color,box-shadow,transform,scale,background-color] duration-200 ease-[var(--cordis-ease-out)]',
                    'motion-reduce:transition-none motion-reduce:transform-none',
                    'focus-visible:outline-2 focus-visible:outline-transparent focus-visible:bg-surface',
                    error
                      ? 'border-error focus-visible:border-error focus-visible:ring-[3px] focus-visible:ring-error/30'
                      : cn(
                          isFilled ? 'border-accent/40' : 'border-border',
                          'enabled:hover:border-accent/50',
                          'focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-focus-ring/30',
                        ),
                    isPopped && 'motion-safe:scale-[1.04]',
                    'disabled:cursor-not-allowed disabled:opacity-55',
                  )}
                />
              </div>
            );
          })}
        </div>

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
    </fieldset>
  );
}
