import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Surface } from '@/components/ui/Surface';
import { typography, useTheme } from '@/theme';

import { EyeIcon, LockIcon } from './LoginIcons';

export interface PasswordInputFieldProps {
  value: string;
  onChangeText: (text: string) => void;
}

export function PasswordInputField({ value, onChangeText }: PasswordInputFieldProps) {
  const { colors } = useTheme();
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={[typography.label, styles.label, { color: colors.text }]}>
        Mật khẩu
      </Text>
      <Surface variant="field" style={styles.field}>
        <LockIcon color={colors.link} />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Nhập mật khẩu"
          placeholderTextColor={colors.textMuted}
          secureTextEntry={!visible}
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="password"
          style={[typography.input, styles.input, { color: colors.text }]}
        />

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          hitSlop={10}
          onPress={() => setVisible((prev) => !prev)}
          style={({ pressed }) => [styles.eyeButton, pressed && styles.pressed]}>
          <EyeIcon color={colors.link} hidden={visible} />
        </Pressable>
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
    paddingLeft: 10,
    paddingRight: 12,
    gap: 11,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
  },
  eyeButton: {
    padding: 4,
  },
  pressed: {
    opacity: 0.7,
  },
});
