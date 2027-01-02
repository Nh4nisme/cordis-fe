import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Surface } from '@/components/ui/Surface';
import { fonts, typography, useTheme } from '@/theme';

import { ShieldIcon } from './LoginIcons';
import { PasswordInputField } from './PasswordInputField';
import { PhoneInputField } from './PhoneInputField';

export interface LoginFormCardProps {
  countryCode: string;
  phone: string;
  password: string;
  errorMessage: string | null;
  onChangePhone: (value: string) => void;
  onChangePassword: (value: string) => void;
  onPressCountryCode: () => void;
  onPressForgotPassword: () => void;
  onPressSubmit: () => void;
  onPressCreateAccount: () => void;
}

export function LoginFormCard({
  countryCode,
  phone,
  password,
  errorMessage,
  onChangePhone,
  onChangePassword,
  onPressCountryCode,
  onPressForgotPassword,
  onPressSubmit,
  onPressCreateAccount,
}: LoginFormCardProps) {
  const { colors } = useTheme();

  return (
    <Surface variant="card" elevated style={styles.card}>
      <Text style={[typography.eyebrow, { color: colors.link }]}>
        TRUY CẬP TÀI KHOẢN
      </Text>

      <Text style={[styles.title, { color: colors.text }]}>Đăng nhập</Text>

      <Text style={[styles.subtitle, { color: colors.textMuted }]}>
        Dùng số điện thoại đã đăng ký Cordis.
      </Text>

      <View style={styles.formSection}>
        <PhoneInputField
          countryCode={countryCode}
          value={phone}
          onChangeText={onChangePhone}
          onPressCountryCode={onPressCountryCode}
        />

        <View style={styles.passwordGroup}>
          <PasswordInputField value={password} onChangeText={onChangePassword} />

          <Pressable
            accessibilityRole="button"
            onPress={onPressForgotPassword}
            style={({ pressed }) => [styles.forgotLink, pressed && styles.pressed]}>
            <Text style={[styles.forgotText, { color: colors.link }]}>
              Quên mật khẩu?
            </Text>
          </Pressable>
        </View>

        {errorMessage ? (
          <Text style={[typography.caption, { color: colors.danger }]}>
            {errorMessage}
          </Text>
        ) : null}

        <PrimaryButton label="Đăng nhập" onPress={onPressSubmit} style={styles.submitButton} />
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.signupRow}>
        <Text style={[typography.caption, { color: colors.textMuted }]}>
          Bạn chưa có tài khoản?
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={onPressCreateAccount}
          style={({ pressed }) => pressed && styles.pressed}>
          <Text style={[typography.captionStrong, { color: colors.link }]}>
            Tạo tài khoản
          </Text>
        </Pressable>
      </View>

      <View style={styles.securityNote}>
        <ShieldIcon color={colors.link} />
        <Text style={[typography.meta, { color: colors.textMuted }]}>
          Không chia sẻ mật khẩu hoặc mã xác minh.
        </Text>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 31,
    lineHeight: 44,
    letterSpacing: -0.93,
    marginTop: 6,
  },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  formSection: {
    marginTop: 24,
    gap: 16,
  },
  passwordGroup: {
    gap: 6,
  },
  forgotLink: {
    alignSelf: 'flex-end',
    paddingVertical: 2,
  },
  forgotText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    lineHeight: 17,
  },
  submitButton: {
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginTop: 31,
  },
  signupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 30,
  },
  pressed: {
    opacity: 0.7,
  },
});
