const light = {
  background: '#F3EDFC',
  surface: '#FFFFFF8F',
  surfaceSolid: '#F3EAF9',
  surfaceBorderGlass: '#FFFFFFED',
  surfaceBorderSolid: '#FFFFFFAD',
  field: '#E7DAFC',
  border: '#CAB7E4',
  text: '#241831',
  textMuted: '#51405F',
  primary: '#6135CC',
  accent: '#FF7EB3',
  button: '#6135CC',
  onButton: '#FFFFFF',
  link: '#4C2A9A',
  danger: '#B3261E',
  shadow: '#906CAB40',
  highlight: '#FFFFFFC7',
  buttonShadow: '#744DAE5C',
  buttonHighlight: '#FFFFFF94',
  bannerBase: '#E7DAFC',
  bannerGlowStart: 'rgba(123, 92, 255, 0.12)',
  bannerGlowEnd: 'rgba(255, 126, 179, 0.23)',
} as const;

export type ThemeColors = {
  [K in keyof typeof light]: string;
};

const dark: ThemeColors = {
  background: '#281C39',
  surface: '#2B1C3EBD',
  surfaceSolid: '#332442',
  surfaceBorderGlass: '#BAA0DD7A',
  surfaceBorderSolid: '#E3C9FF36',
  field: '#48305F',
  border: '#674E80',
  text: '#FCF3FF',
  textMuted: '#DECDE9',
  primary: '#7544D7',
  accent: '#E07FC0',
  button: '#7544D7',
  onButton: '#FFFFFF',
  link: '#E4CDFF',
  danger: '#FFB4AB',
  shadow: '#13091F85',
  highlight: '#EAD6FF29',
  buttonShadow: '#1A0A2D5C',
  buttonHighlight: '#DCC1FC2B',
  bannerBase: '#48305F',
  bannerGlowStart: 'rgba(123, 92, 255, 0.12)',
  bannerGlowEnd: 'rgba(255, 126, 179, 0.23)',
};

export const palettes = { light, dark };
