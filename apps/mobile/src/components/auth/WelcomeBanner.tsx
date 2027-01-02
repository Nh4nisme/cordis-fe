import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

import { fonts, typography, useTheme } from '@/theme';

const REFRACTION_RINGS = [
  { left: 66.7, top: -50.7, width: 252.54, height: 263.25 },
  { left: 80.85, top: -38.7, width: 247.54, height: 257.25 },
  { left: 95, top: -26.7, width: 242.54, height: 251.25 },
  { left: 109.15, top: -14.7, width: 237.54, height: 245.25 },
  { left: 123.3, top: -2.7, width: 232.54, height: 239.25 },
  { left: 137.45, top: 9.3, width: 227.54, height: 233.25 },
  { left: 151.6, top: 21.3, width: 222.54, height: 227.25 },
] as const;

export function WelcomeBanner() {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bannerBase }]}>
      <LinearGradient
        colors={[colors.bannerGlowStart, colors.bannerGlowEnd]}
        start={{ x: 0.08, y: 0 }}
        end={{ x: 0.93, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View pointerEvents="none" style={styles.decorLayer}>
        <Svg
          width={264}
          height={304}
          viewBox="0 0 313.52 354.2"
          style={styles.haloGlow}>
          <Defs>
            <SvgLinearGradient id="haloGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor="#7B5CFF" stopOpacity={0.33} />
              <Stop offset="1" stopColor="#FF7EB3" stopOpacity={0.27} />
            </SvgLinearGradient>
          </Defs>
          <Ellipse cx="156.76" cy="177.1" rx="131.76" ry="152.1" fill="url(#haloGrad)" />
        </Svg>

        {REFRACTION_RINGS.map((ring, idx) => (
          <View
            key={idx}
            style={[
              styles.ringWrapper,
              {
                left: ring.left,
                top: ring.top,
                width: ring.width,
                height: ring.height,
              },
            ]}>
            <Svg width={ring.width} height={ring.height} viewBox={`0 0 ${ring.width} ${ring.height}`}>
              <Defs>
                <SvgLinearGradient id={`ringGrad-${idx}`} x1="0" y1="0.25" x2="1" y2="0.85">
                  <Stop offset="0" stopColor="#9D4EFF" stopOpacity={0.5} />
                  <Stop offset="1" stopColor="#FF7EB3" stopOpacity={0.16} />
                </SvgLinearGradient>
              </Defs>
              <Ellipse
                cx={ring.width / 2}
                cy={ring.height / 2}
                rx={ring.width / 2 - 1}
                ry={ring.height / 2 - 1}
                stroke={`url(#ringGrad-${idx})`}
                strokeWidth={1.5}
                fill="none"
              />
            </Svg>
          </View>
        ))}
      </View>

      <View
        style={[
          styles.brandBadge,
          {
            backgroundColor: colors.button,
            borderColor: colors.border,
          },
        ]}>
        <Text style={[styles.brandText, { color: colors.onButton }]}>Cordis</Text>
      </View>

      <Text style={[typography.eyebrow, styles.eyebrow, { color: colors.link }]}>
        {'CORDIS  /  KẾT NỐI'}
      </Text>

      <Text style={[typography.heading, styles.heading, { color: colors.text }]}>
        {'Chào mừng\nbạn trở lại'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 195,
    borderRadius: 22,
    overflow: 'hidden',
    paddingHorizontal: 17,
    paddingTop: 17,
    paddingBottom: 17,
  },
  decorLayer: {
    ...StyleSheet.absoluteFill,
  },
  haloGlow: {
    position: 'absolute',
    left: 154,
    top: -58,
  },
  ringWrapper: {
    position: 'absolute',
    transform: [{ rotate: '21deg' }],
  },
  brandBadge: {
    width: 69,
    height: 49,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -9,
  },
  brandText: {
    fontFamily: fonts.bold,
    fontSize: 15,
    lineHeight: 29,
    letterSpacing: -0.45,
  },
  eyebrow: {
    marginTop: 14,
  },
  heading: {
    marginTop: 3,
  },
});
