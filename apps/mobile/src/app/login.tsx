import { router, type Href } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoginFormCard } from '@/components/auth/LoginFormCard';
import { OpticalBackground } from '@/components/auth/OpticalBackground';
import { WelcomeBanner } from '@/components/auth/WelcomeBanner';
import { spacing, useTheme } from '@/theme';

const COUNTRY_CODES = ['+84', '+1', '+81', '+82'] as const;

export default function LoginScreen() {
  const { isDark } = useTheme();
  const [countryCode, setCountryCode] = useState<string>('+84');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSelectCountryCode = () => {
    Alert.alert(
      'Chọn mã vùng',
      undefined,
      [
        ...COUNTRY_CODES.map((code) => ({
          text: code,
          onPress: () => setCountryCode(code),
        })),
        { text: 'Đóng', style: 'cancel' as const },
      ],
    );
  };

  const handleSubmit = () => {
    const trimmedPhone = phone.trim();
    if (!trimmedPhone) {
      setErrorMessage('Vui lòng nhập số điện thoại.');
      return;
    }
    if (!password) {
      setErrorMessage('Vui lòng nhập mật khẩu.');
      return;
    }
    setErrorMessage(null);
    router.replace('/(tabs)' as Href);
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Quên mật khẩu',
      'Tính năng đặt lại mật khẩu sẽ được kích hoạt khi kết nối backend.',
    );
  };

  const handleCreateAccount = () => {
    Alert.alert(
      'Tạo tài khoản',
      'Màn hình đăng ký tài khoản sẽ được bổ sung ở bước tiếp theo.',
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <OpticalBackground />

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView style={styles.flex}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <WelcomeBanner />
            <LoginFormCard
              countryCode={countryCode}
              phone={phone}
              password={password}
              errorMessage={errorMessage}
              onChangePhone={(text) => {
                setPhone(text);
                if (errorMessage) setErrorMessage(null);
              }}
              onChangePassword={(text) => {
                setPassword(text);
                if (errorMessage) setErrorMessage(null);
              }}
              onPressCountryCode={handleSelectCountryCode}
              onPressForgotPassword={handleForgotPassword}
              onPressSubmit={handleSubmit}
              onPressCreateAccount={handleCreateAccount}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: 5,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
});
