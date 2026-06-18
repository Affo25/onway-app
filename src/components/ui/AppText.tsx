import { StyleSheet, TextStyle, StyleProp } from 'react-native';
import { Text, TextProps } from 'react-native-paper';
import { colors, typography, fontForWeight } from '../../theme';

export type AppTextVariant = keyof typeof typography;

type AppTextProps = TextProps<AppTextVariant> & {
  variant?: AppTextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
};

function applyFontFamily(style: StyleProp<TextStyle>): TextStyle | undefined {
  const flat = StyleSheet.flatten(style);
  if (!flat) {
    return undefined;
  }

  if (flat.fontFamily) {
    return flat;
  }

  const { fontWeight, ...rest } = flat;
  return {
    ...rest,
    fontFamily: fontForWeight(fontWeight ?? '400'),
  };
}

export function AppText({
  variant = 'body',
  color = colors.text,
  style,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text style={[typography[variant], { color }, applyFontFamily(style)]} {...rest}>
      {children}
    </Text>
  );
}

export const textStyles = StyleSheet.create(typography);
