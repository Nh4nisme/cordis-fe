import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';

import { useTheme } from '@/theme';

export function OpticalBackground() {
  const { isDark, colors } = useTheme();
  const ellipseOpacity = isDark ? 0.28 : 0.46;

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]}>
      <Svg
        width="100%"
        height="100%"
        viewBox="179.4 455.76 390 844"
        preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient
            id="bgBase"
            x1="54.9296"
            y1="118.873"
            x2="507.575"
            y2="328.034"
            gradientUnits="userSpaceOnUse">
            <Stop stopColor={isDark ? '#291A40' : '#E8DDF9'} />
            <Stop offset="0.5" stopColor={isDark ? '#201629' : '#F5EBFB'} />
            <Stop offset="1" stopColor={isDark ? '#3D2340' : '#F8DCEB'} />
          </LinearGradient>
          <RadialGradient
            id="glowPurpleTop"
            cx="50%"
            cy="50%"
            r="50%">
            <Stop stopColor={isDark ? '#9D4EFF' : '#7B5CFF'} stopOpacity={isDark ? 0.37 : 0.28} />
            <Stop offset="1" stopColor={isDark ? '#9D4EFF' : '#7B5CFF'} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient
            id="glowPinkBottom"
            cx="50%"
            cy="50%"
            r="50%">
            <Stop stopColor={isDark ? '#E07FC0' : '#FF7EB3'} stopOpacity={isDark ? 0.25 : 0.33} />
            <Stop offset="1" stopColor={isDark ? '#E07FC0' : '#FF7EB3'} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient
            id="glowPurpleRight"
            cx="50%"
            cy="50%"
            r="50%">
            <Stop stopColor={isDark ? '#9D4EFF' : '#7B5CFF'} stopOpacity={isDark ? 0.2 : 0.29} />
            <Stop offset="1" stopColor={isDark ? '#9D4EFF' : '#7B5CFF'} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="179.4" y="455.76" width="390" height="844" fill="url(#bgBase)" />
        <Ellipse opacity={ellipseOpacity} cx="292.5" cy="654.1" rx="292.5" ry="654.1" fill="url(#glowPurpleTop)" />
        <Ellipse opacity={ellipseOpacity} cx="495.3" cy="1190.04" rx="206.7" ry="472.64" fill="url(#glowPinkBottom)" />
        <Ellipse opacity={ellipseOpacity} cx="563.55" cy="582.36" rx="142.35" ry="506.4" fill="url(#glowPurpleRight)" />
      </Svg>
    </View>
  );
}
