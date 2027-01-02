export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { sm: 12, md: 16, lg: 24 } as const;

export const fonts = {
  regular: 'BeVietnamPro_400Regular',
  medium: 'BeVietnamPro_500Medium',
  semiBold: 'BeVietnamPro_600SemiBold',
  bold: 'BeVietnamPro_700Bold',
} as const;

export const typography = {
  title: { fontFamily: fonts.bold, fontSize: 32, lineHeight: 45, letterSpacing: -0.96 },
  heading: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 40, letterSpacing: -0.84 },
  logo: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 29, letterSpacing: -0.6 },
  body: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
  button: { fontFamily: fonts.semiBold, fontSize: 14, lineHeight: 20 },
  input: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 19 },
  label: { fontFamily: fonts.bold, fontSize: 13, lineHeight: 19 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 17 },
  captionStrong: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 17 },
  meta: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 16 },
  eyebrow: { fontFamily: fonts.bold, fontSize: 10, lineHeight: 15, letterSpacing: 1 },
} as const;

export type TextVariant = keyof typeof typography;
