import { BlurView } from 'expo-blur';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View, type ViewProps } from 'react-native';

import { radius, useTheme } from '@/theme';

export type SurfaceVariant = 'bar' | 'card' | 'button' | 'field';

export interface SurfaceProps extends ViewProps {
  variant?: SurfaceVariant;
  elevated?: boolean;
}

export function Surface({
  variant = 'card',
  elevated = false,
  style,
  children,
  ...props
}: SurfaceProps) {
  const { isDark, colors } = useTheme();
  const [reduceTransparency, setReduceTransparency] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceTransparencyEnabled().then((enabled) => {
      if (mounted) setReduceTransparency(enabled);
    });
    const sub = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduceTransparency);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  if (variant === 'field') {
    return (
      <View
        {...props}
        style={[
          styles.fieldBase,
          { backgroundColor: colors.field },
          style,
        ]}>
        {children}
      </View>
    );
  }

  const cardSurfaceStyle = [
    styles.base,
    variant === 'card' && styles.cardRadius,
    variant === 'bar' && styles.barRadius,
    variant === 'button' && styles.buttonRadius,
    {
      borderColor: colors.surfaceBorderGlass,
      borderWidth: StyleSheet.hairlineWidth * 2,
    },
  ];

  if (reduceTransparency) {
    return (
      <View
        {...props}
        style={[
          ...cardSurfaceStyle,
          { backgroundColor: colors.surfaceSolid },
          style,
        ]}>
        {children}
      </View>
    );
  }

  const useGlass = isLiquidGlassAvailable() && (variant !== 'card' || elevated);
  if (useGlass) {
    return (
      <GlassView
        {...props}
        isInteractive={variant === 'button'}
        style={[
          ...cardSurfaceStyle,
          { backgroundColor: colors.surface },
          style,
        ]}>
        {children}
      </GlassView>
    );
  }

  return (
    <BlurView
      intensity={40}
      tint={isDark ? 'dark' : 'light'}
      {...props}
      style={[
        ...cardSurfaceStyle,
        styles.blurContainer,
        { backgroundColor: colors.surface },
        style,
      ]}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  blurContainer: {
    overflow: 'hidden',
  },
  cardRadius: {
    borderRadius: radius.lg,
  },
  barRadius: {
    borderRadius: radius.md,
  },
  buttonRadius: {
    borderRadius: 999,
  },
  fieldBase: {
    borderRadius: 13,
  },
});
