import { StyleSheet, View, type ViewProps } from 'react-native';

import { radius, useTheme } from '@/theme';

export type SurfaceVariant = 'bar' | 'card' | 'button' | 'field';

export interface SurfaceProps extends ViewProps {
  variant?: SurfaceVariant;
  elevated?: boolean;
}

export function Surface({
  variant = 'card',
  style,
  children,
  ...props
}: SurfaceProps) {
  const { colors } = useTheme();

  if (variant === 'field') {
    return (
      <View
        {...props}
        style={[
          styles.fieldBase,
          {
            backgroundColor: colors.field,
            borderColor: colors.surfaceBorderSolid,
            borderWidth: 1,
            boxShadow: `inset 3px 3px 8px ${colors.shadow}`,
          },
          style,
        ]}>
        {children}
      </View>
    );
  }

  return (
    <View
      {...props}
      style={[
        variant === 'card' && styles.cardRadius,
        variant === 'bar' && styles.barRadius,
        variant === 'button' && styles.buttonRadius,
        {
          backgroundColor: colors.surfaceSolid,
          borderColor: colors.surfaceBorderSolid,
          borderWidth: 1,
          boxShadow: `4px 5px 10px ${colors.shadow}, -3px -3px 7px ${colors.highlight}`,
        },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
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
