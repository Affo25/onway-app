import { StyleSheet, ViewStyle, StyleProp, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Button, ButtonProps, IconButton, IconButtonProps } from 'react-native-paper';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';

type AppButtonProps = Omit<ButtonProps, 'children'> & {
  label: string;
  gradient?: boolean;
  fullWidth?: boolean;
  gradientColors?: string[];
  gradientLocations?: number[];
};

export function AppButton({
  label,
  gradient = false,
  fullWidth = false,
  mode = 'contained',
  style,
  contentStyle,
  labelStyle,
  textColor,
  buttonColor,
  gradientColors,
  gradientLocations,
  ...rest
}: AppButtonProps) {
  const buttonStyle = [
    styles.button,
    fullWidth && styles.fullWidth,
    style,
  ] as StyleProp<ViewStyle>;

  const flatButtonStyle = StyleSheet.flatten(buttonStyle) ?? {};
  const borderRadius =
    typeof flatButtonStyle.borderRadius === 'number'
      ? flatButtonStyle.borderRadius
      : 12;

  if (gradient && mode === 'contained') {
    return (
      <View style={buttonStyle}>
        <LinearGradient
          colors={gradientColors ?? [colors.primary, colors.primaryDark]}
          locations={gradientLocations}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradient, { borderRadius }]}>
          <Button
            mode="contained"
            buttonColor="transparent"
            textColor={colors.white}
            contentStyle={[styles.gradientContent, contentStyle]}
            labelStyle={[styles.gradientLabel, labelStyle]}
            style={[styles.gradientButton, { borderRadius }]}
            {...rest}>
            {label}
          </Button>
        </LinearGradient>
      </View>
    );
  }

  const resolvedButtonColor =
    buttonColor ?? (mode === 'contained' ? colors.primary : undefined);
  const resolvedTextColor =
    textColor ??
    (mode === 'contained'
      ? colors.white
      : mode === 'outlined'
        ? colors.primary
        : colors.textSecondary);

  return (
    <Button
      mode={mode}
      buttonColor={resolvedButtonColor}
      textColor={resolvedTextColor}
      style={buttonStyle}
      contentStyle={contentStyle}
      labelStyle={[styles.label, labelStyle]}
      {...rest}>
      {label}
    </Button>
  );
}

export function AppIconButton({
  style,
  iconColor = colors.text,
  ...rest
}: IconButtonProps) {
  return (
    <IconButton
      style={[styles.iconButton, style]}
      iconColor={iconColor}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
  },
  fullWidth: {
    width: '100%',
  },
  gradient: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    borderRadius: 12,
  },
  gradientContent: {
    height: 48,
  },
  gradientLabel: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
  },
  label: {
    fontSize: 14,
    fontFamily: fonts.extraBold,
  },
  iconButton: {
    margin: 0,
  },
});
