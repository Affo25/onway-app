import { ReactNode } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../../theme';

type GradientCardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  vertical?: boolean;
};

export function GradientCard({
  children,
  style,
  vertical = true,
}: GradientCardProps) {
  return (
    <LinearGradient
      colors={[colors.primaryGradientStart, colors.primaryGradientEnd]}
      start={vertical ? { x: 0.5, y: 0 } : { x: 0, y: 0 }}
      end={vertical ? { x: 0.5, y: 1 } : { x: 1, y: 1 }}
      style={[styles.card, style]}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
  },
});
