import { useId } from 'react';
import { cn } from '@/lib/cn';
import { Button } from './button';

export type ErrorStateCode = '404' | '500';
export type ErrorStateSize = 'desktop' | 'mobile';

export interface ErrorStateAction {
  label: string;
  onClick?: () => void;
}

export interface ErrorStateProps {
  code: ErrorStateCode;
  size?: ErrorStateSize;
  title?: string;
  description?: string;
  primaryAction?: ErrorStateAction;
  /** Pass `null` to omit the secondary action button. */
  secondaryAction?: ErrorStateAction | null;
  className?: string;
}

const DEFAULT_COPY: Record<
  ErrorStateCode,
  {
    title: string;
    description: string;
    primaryLabel: string;
    secondaryLabel: string;
  }
> = {
  '404': {
    title: 'Không tìm thấy trang',
    description: 'Liên kết có thể đã hết hạn hoặc nội dung không còn tồn tại.',
    primaryLabel: 'Về Tin nhắn',
    secondaryLabel: 'Quay lại',
  },
  '500': {
    title: 'Cordis đang gặp sự cố',
    description: 'Cordis chưa thể tải nội dung lúc này. Bạn có thể thử lại sau ít phút.',
    primaryLabel: 'Thử lại',
    secondaryLabel: 'Về Tin nhắn',
  },
};

export function ErrorState({
  code,
  size = 'desktop',
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
}: ErrorStateProps) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const gradientId = `${uid}-refract`;

  const defaults = DEFAULT_COPY[code];
  const resolvedTitle = title ?? defaults.title;
  const resolvedDescription = description ?? defaults.description;
  const resolvedPrimary = primaryAction ?? { label: defaults.primaryLabel };
  const resolvedSecondary =
    secondaryAction === null
      ? null
      : (secondaryAction ?? { label: defaults.secondaryLabel });

  const isMobile = size === 'mobile';

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'cordis-animate-fade-up cordis-specular-rim flex w-full flex-col items-center rounded-[24px] border border-border bg-surface text-center shadow-[var(--cordis-shadow-card)]',
        isMobile ? 'max-w-[348px] p-4' : 'max-w-[536px] p-6',
        className,
      )}
    >
      {/* Optical plate matching Figma 05 / Error state */}
      <div
        className={cn(
          'relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[20px]',
          isMobile ? 'h-[138px]' : 'h-[168px]',
        )}
        style={{ background: 'var(--cordis-plate-gradient)' }}
      >
        {/* Refraction contour arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 150"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g transform="rotate(-18 160 75)" opacity="0.45">
            <ellipse cx="160" cy="75" rx="92" ry="76" stroke={`url(#${gradientId})`} strokeWidth="1" />
            <ellipse cx="152" cy="75" rx="88" ry="82" stroke={`url(#${gradientId})`} strokeWidth="1" />
            <ellipse cx="144" cy="75" rx="84" ry="88" stroke={`url(#${gradientId})`} strokeWidth="1" />
            <ellipse cx="136" cy="75" rx="80" ry="94" stroke={`url(#${gradientId})`} strokeWidth="1" />
          </g>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="320" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9D4EFF" stopOpacity="0.65" />
              <stop offset="1" stopColor="#FF7EB3" stopOpacity="0.55" />
            </linearGradient>
          </defs>
        </svg>

        {/* Four-point spark accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="cordis-animate-spark pointer-events-none absolute top-5 right-10 h-5 w-5 text-accent"
        >
          <path
            d="M10 1.5L11.9 8.1L18.5 10L11.9 11.9L10 18.5L8.1 11.9L1.5 10L8.1 8.1L10 1.5Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>

        <span
          className={cn(
            'relative font-bold tracking-[-0.03em] text-ink',
            isMobile ? 'text-[64px] leading-[76px]' : 'text-[76px] leading-[88px]',
          )}
        >
          {code}
        </span>
        <span className="relative mt-1 text-[10px] font-bold tracking-[0.08em] uppercase text-accent">
          MÃ TRẠNG THÁI
        </span>
      </div>

      <h2
        id={titleId}
        className={cn(
          'mt-5 font-bold text-ink',
          isMobile ? 'text-[22px] leading-[30px]' : 'text-[26px] leading-[36px]',
        )}
      >
        {resolvedTitle}
      </h2>

      <p
        className={cn(
          'mt-2 max-w-[340px] font-normal text-muted',
          isMobile ? 'text-[13px] leading-[19px]' : 'text-[14px] leading-5',
        )}
      >
        {resolvedDescription}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 pb-1">
        <Button appearance="primary" onClick={resolvedPrimary.onClick}>
          {resolvedPrimary.label}
        </Button>
        {resolvedSecondary ? (
          <Button appearance="secondary" onClick={resolvedSecondary.onClick}>
            {resolvedSecondary.label}
          </Button>
        ) : null}
      </div>
    </section>
  );
}
