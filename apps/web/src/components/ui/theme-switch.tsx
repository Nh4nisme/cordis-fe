import type { MouseEvent } from 'react';
import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useTheme, type DropOrigin } from '@/theme';
import type { ThemePreference } from '@/theme/tokens';

export type ThemeSwitchVariant = 'default' | 'compact';

export interface ThemeSwitchProps {
  disabled?: boolean;
  variant?: ThemeSwitchVariant;
  className?: string;
  ariaLabel?: string;
}

interface ThemeOption {
  value: ThemePreference;
  label: string;
  icon: LucideIcon;
}

const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: 'light', label: 'Sáng', icon: Sun },
  { value: 'dark', label: 'Tối', icon: Moon },
  { value: 'system', label: 'Hệ thống', icon: Monitor },
] as const;

export function ThemeSwitch({
  disabled = false,
  variant = 'default',
  className,
  ariaLabel = 'Chọn giao diện',
}: ThemeSwitchProps) {
  const { preference, resolvedTheme, setPreference } = useTheme();
  const activeIndex = Math.max(
    0,
    THEME_OPTIONS.findIndex((option) => option.value === preference),
  );
  const isCompact = variant === 'compact';

  const handleSelect = (
    event: MouseEvent<HTMLButtonElement>,
    value: ThemePreference,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const hasPointer = event.clientX !== 0 || event.clientY !== 0;
    const origin: DropOrigin = hasPointer
      ? { x: event.clientX, y: event.clientY }
      : { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };

    setPreference(value, origin);
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex shrink-0 items-center rounded-full border border-border bg-surface/82 p-1 backdrop-blur-md shadow-[var(--cordis-shadow-btn-secondary)]',
        className,
      )}
    >
      <div className="relative grid grid-cols-3">
        <span
          aria-hidden="true"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
          className={cn(
            'pointer-events-none absolute inset-y-0 left-0 w-1/3 rounded-full bg-primary',
            'shadow-[inset_0_1px_0_rgba(255,255,255,0.34),var(--cordis-shadow-btn-primary)]',
            'transition-transform duration-300 ease-[cubic-bezier(0.34,1.35,0.64,1)] motion-reduce:transition-none',
            disabled && 'opacity-70',
          )}
        />

        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
          const active = preference === value;
          const buttonAriaLabel =
            value === 'system' && active
              ? `${label} (đang dùng ${resolvedTheme === 'dark' ? 'Tối' : 'Sáng'})`
              : undefined;

          return (
            <button
              key={value}
              type="button"
              disabled={disabled}
              aria-pressed={active}
              aria-label={buttonAriaLabel}
              onClick={(event) => handleSelect(event, value)}
              className={cn(
                'relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full font-semibold leading-5 whitespace-nowrap select-none cursor-pointer',
                isCompact
                  ? 'min-h-[32px] px-2.5 text-[11px]'
                  : 'min-h-[36px] px-3.5 text-[12px]',
                'transition-[color,transform] duration-200 ease-[var(--cordis-ease-out)]',
                'motion-reduce:transition-none motion-reduce:transform-none',
                'focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-[3px] focus-visible:ring-focus-ring',
                'enabled:active:motion-safe:scale-[0.96]',
                'disabled:cursor-not-allowed disabled:opacity-50',
                active ? 'text-primary-fg' : 'text-muted enabled:hover:text-ink',
              )}
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
