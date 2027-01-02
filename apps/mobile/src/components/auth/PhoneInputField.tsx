import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Surface } from '@/components/ui/Surface';
import { fonts, typography, useTheme } from '@/theme';

import { ChevronDownIcon } from './LoginIcons';

export interface PhoneInputFieldProps {
  countryCode: string;
  value: string;
  onChangeText: (text: string) => void;
  onPressCountryCode: () => void;
}

export function PhoneInputField({
  countryCode,
  value,
  onChangeText,
  onPressCountryCode,
}: PhoneInputFieldProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.wrapper}>
      <Text style={[typography.label, styles.label, { color: colors.text }]}>
        Số điện thoại
      </Text>
      <Surface variant="field" style={styles.field}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Chọn mã vùng"
          onPress={onPressCountryCode}
          style={({ pressed }) => [styles.countryButton, pressed && styles.pressed]}>
          <Text style={[styles.countryText, { color: colors.link }]}>{countryCode}</Text>
          <ChevronDownIcon color={colors.link} />
        </Pressable>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Nhập số điện thoại"
          placeholderTextColor={colors.textMuted}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          style={[typography.input, styles.input, { color: colors.text }]}
        />
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 5,
  },
  label: {
    marginLeft: 1,
  },
  field: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  countryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingRight: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  countryText: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    lineHeight: 19,
  },
  divider: {
    width: 1,
    height: 28,
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
  },
});
