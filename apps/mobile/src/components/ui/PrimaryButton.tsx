import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { typography, useTheme } from '@/theme';

export interface PrimaryButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
}

export function PrimaryButton({ label, disabled, style, ...props }: PrimaryButtonProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      {...props}
      style={(state) => [
        styles.button,
        {
          backgroundColor: colors.button,
          opacity: disabled ? 0.55 : state.pressed ? 0.88 : 1,
          boxShadow: `3px 4px 7px ${colors.buttonShadow}, -2px -2px 6px ${colors.buttonHighlight}`,
        },
        typeof style === 'function' ? style(state) : style,
      ]}>
      <Text style={[typography.button, { color: colors.onButton }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    borderRadius: 99,
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
