import type { ResolvedTheme } from './tokens';

export interface DropOrigin {
  x: number;
  y: number;
}

export interface LiquidRippleEvent {
  id: number;
  x: number;
  y: number;
  radius: number;
  targetTheme: ResolvedTheme;
  fallbackWash?: boolean;
}

interface LiquidDropOverlayProps {
  event: LiquidRippleEvent | null;
}

/**
 * Water-drop meniscus refraction rings expanding from the theme trigger point,
 * paired with the View Transitions circular reveal (or a soft radial wash
 * fallback when document.startViewTransition is unavailable).
 */
export function LiquidDropOverlay({ event }: LiquidDropOverlayProps) {
  const diameter = event ? event.radius * 2 : 0;
  const isDarkTarget = event?.targetTheme === 'dark';

  const primaryBorder = isDarkTarget ? '#9D4EFF' : '#7B5CFF';
  const primaryGlow = isDarkTarget
    ? 'inset 0 0 28px rgba(157, 78, 255, 0.28), 0 0 18px rgba(199, 166, 255, 0.32)'
    : 'inset 0 0 28px rgba(123, 92, 255, 0.22), 0 0 18px rgba(255, 255, 255, 0.65)';
  const trailingBorder = isDarkTarget
    ? 'rgba(199, 166, 255, 0.68)'
    : 'rgba(255, 126, 179, 0.55)';
  const washGradient = isDarkTarget
    ? 'radial-gradient(circle, rgba(157, 78, 255, 0.34) 0%, rgba(157, 78, 255, 0.14) 52%, transparent 74%)'
    : 'radial-gradient(circle, rgba(123, 92, 255, 0.28) 0%, rgba(255, 126, 179, 0.12) 52%, transparent 74%)';

  return (
    <div
      aria-hidden="true"
      style={{
        viewTransitionName: event ? 'cordis-liquid-drop' : undefined,
      }}
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      {event ? (
        <div key={event.id} className="absolute inset-0">
          {event.fallbackWash ? (
            <span
              style={{
                left: event.x,
                top: event.y,
                width: diameter,
                height: diameter,
                marginLeft: -event.radius,
                marginTop: -event.radius,
                background: washGradient,
              }}
              className="cordis-animate-liquid-wash absolute rounded-full will-change-transform"
            />
          ) : null}

          {/* Primary water meniscus ring */}
          <span
            style={{
              left: event.x,
              top: event.y,
              width: diameter,
              height: diameter,
              marginLeft: -event.radius,
              marginTop: -event.radius,
              borderColor: primaryBorder,
              boxShadow: primaryGlow,
            }}
            className="cordis-animate-liquid-ring absolute rounded-full border-[1.5px] will-change-transform"
          />

          {/* Secondary trailing refraction ripple */}
          <span
            style={{
              left: event.x,
              top: event.y,
              width: diameter,
              height: diameter,
              marginLeft: -event.radius,
              marginTop: -event.radius,
              borderColor: trailingBorder,
            }}
            className="cordis-animate-liquid-trail absolute rounded-full border will-change-transform"
          />
        </div>
      ) : null}
    </div>
  );
}
