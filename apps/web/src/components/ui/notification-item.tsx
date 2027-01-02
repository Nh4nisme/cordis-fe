import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { AtSign, Bell, PhoneCall, UserPlus } from 'lucide-react';
import { cn } from '@/lib/cn';

export type NotificationType = 'mention' | 'friend' | 'call' | 'system';

export interface NotificationItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'type'> {
  type?: NotificationType;
  read?: boolean;
  title: string;
  body: string;
  time: string;
}

const TYPE_ICONS: Record<NotificationType, typeof Bell> = {
  mention: AtSign,
  friend: UserPlus,
  call: PhoneCall,
  system: Bell,
};

export const NotificationItem = forwardRef<HTMLButtonElement, NotificationItemProps>(
  function NotificationItem(
    {
      type = 'system',
      read = false,
      title,
      body,
      time,
      className,
      ...props
    },
    ref,
  ) {
    const Icon = TYPE_ICONS[type];

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          'group flex w-full items-center gap-3 rounded-[16px] border border-border px-3.5 py-3 text-left cursor-pointer',
          'transition-[background-color,border-color,transform,translate,scale,filter,box-shadow] duration-200 ease-[var(--cordis-ease-out)] motion-reduce:transition-none motion-reduce:transform-none',
          'motion-safe:enabled:hover:-translate-y-[1px] enabled:hover:border-accent/40 motion-safe:enabled:active:translate-y-0 motion-safe:enabled:active:scale-[0.99]',
          'focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-[3px] focus-visible:ring-focus-ring',
          'disabled:cursor-not-allowed disabled:opacity-55',
          read
            ? 'bg-surface enabled:hover:bg-selected/45'
            : 'bg-selected enabled:hover:brightness-[0.98] dark:enabled:hover:brightness-110',
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cn(
            'flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] text-accent',
            'transition-transform duration-200 ease-[var(--cordis-ease-out)] motion-safe:group-enabled:group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:transform-none',
            read ? 'bg-selected' : 'bg-surface',
          )}
        >
          <Icon className="h-[18px] w-[18px]" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-bold leading-5 text-ink">
            {title}
          </span>
          <span className="mt-0.5 block truncate text-[13px] font-normal leading-[18px] text-muted">
            {body}
          </span>
        </span>

        <span className="flex shrink-0 flex-col items-end gap-1.5 self-start pt-0.5">
          <span className="text-[11px] font-medium leading-4 text-muted">
            {time}
          </span>
          {!read ? (
            <>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-unread-dot"
              />
              <span className="sr-only">Chưa đọc</span>
            </>
          ) : null}
        </span>
      </button>
    );
  },
);
