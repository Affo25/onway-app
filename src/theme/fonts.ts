import { TextStyle } from 'react-native';

export const fonts = {
  extraLight: 'Manrope-ExtraLight',
  light: 'Manrope-Light',
  regular: 'Manrope-Regular',
  medium: 'Manrope-Medium',
  semiBold: 'Manrope-SemiBold',
  bold: 'Manrope-Bold',
  extraBold: 'Manrope-ExtraBold',
} as const;

export function fontForWeight(
  weight?: TextStyle['fontWeight'] | string | number,
): string {
  const w = String(weight ?? '400');

  if (w === '900' || w === '800' || w === 'extrabold') {
    return fonts.extraBold;
  }
  if (w === '700' || w === 'bold') {
    return fonts.bold;
  }
  if (w === '600' || w === 'semibold') {
    return fonts.semiBold;
  }
  if (w === '500' || w === 'medium') {
    return fonts.medium;
  }
  if (w === '300' || w === 'light') {
    return fonts.light;
  }
  if (w === '200' || w === '100' || w === 'extralight') {
    return fonts.extraLight;
  }
  return fonts.regular;
}

export function withFont(
  style: TextStyle,
): TextStyle & { fontFamily: string } {
  const { fontWeight, ...rest } = style;
  return {
    ...rest,
    fontFamily: fontForWeight(fontWeight ?? '400'),
  };
}
