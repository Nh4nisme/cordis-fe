import { cn } from '@/lib/cn';

export interface TypingIndicatorProps {
  label?: string;
  showLabel?: boolean;
  className?: string;
}

const DOT_DELAYS_MS = [0, 150, 300] as const;

export function TypingIndicator({
  label = 'Đang nhập...',
  showLabel = true,
  className,
}: TypingIndicatorProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-[12px] font-medium text-muted',
        className,
      )}
    >
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        {DOT_DELAYS_MS.map((delayMs) => (
          <span
            key={delayMs}
            style={{ animationDelay: `${delayMs}ms` }}
            className="h-[5px] w-[5px] rounded-full bg-accent cordis-animate-typing-dot"
          />
        ))}
      </span>
      {showLabel ? (
        <span>{label}</span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </span>
  );
}
