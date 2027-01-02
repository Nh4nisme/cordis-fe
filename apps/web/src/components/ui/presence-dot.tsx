import { cn } from '@/lib/cn';

export type PresenceStatus = 'online' | 'busy' | 'away' | 'offline';

export interface PresenceDotProps {
  status: PresenceStatus;
  size?: 'sm' | 'md';
  pulse?: boolean;
  label?: string;
  showLabel?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PresenceDotProps['size']>, string> = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2 w-2',
};

const STATUS_DOT_CLASSES: Record<PresenceStatus, string> = {
  online: 'bg-online',
  away: 'bg-away',
  busy: 'bg-error',
  offline: 'bg-muted/60',
};

const DEFAULT_STATUS_LABELS: Record<PresenceStatus, string> = {
  online: 'Đang hoạt động',
  busy: 'Bận',
  away: 'Tạm vắng',
  offline: 'Ngoại tuyến',
};

export function PresenceDot({
  status,
  size = 'md',
  pulse,
  label,
  showLabel = false,
  className,
}: PresenceDotProps) {
  const shouldPulse = (pulse ?? status === 'online') && status === 'online';
  const resolvedLabel = label ?? DEFAULT_STATUS_LABELS[status];

  return (
    <span
      className={cn(
        'inline-flex items-center',
        showLabel && 'gap-1.5',
        className,
      )}
    >
      <span className="relative inline-flex shrink-0 items-center justify-center">
        {shouldPulse ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-online/45 cordis-animate-presence-pulse motion-reduce:hidden"
          />
        ) : null}
        <span
          aria-hidden="true"
          className={cn(
            'relative inline-block rounded-full',
            SIZE_CLASSES[size],
            STATUS_DOT_CLASSES[status],
          )}
        />
      </span>
      {showLabel ? (
        <span className="text-[12px] font-medium leading-4 text-muted">
          {resolvedLabel}
        </span>
      ) : (
        <span className="sr-only">{resolvedLabel}</span>
      )}
    </span>
  );
}
