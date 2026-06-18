import { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, TextStyle, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme';
import { AppIconButton } from './AppButton';
import { AppText } from './AppText';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  titleStyle?: StyleProp<TextStyle>;
  showWarning?: boolean;
  onWarningPress?: () => void;
  onBack?: () => void;
  rightAction?: ReactNode;
};

export function ScreenHeader({
  title,
  subtitle,
  titleStyle,
  showWarning,
  onWarningPress,
  onBack,
  rightAction,
}: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      {onBack && (
        <Pressable onPress={onBack} style={styles.backBtn} hitSlop={8}>
          <Icon name="arrow-left" size={20} color={colors.text} />
        </Pressable>
      )}
      <View style={[styles.textWrap, onBack && styles.textWrapWithBack]}>
        <AppText variant="header" style={titleStyle}>
          {title}
        </AppText>
        {subtitle && (
          <AppText variant="subHeader" color={colors.textSecondary} style={styles.subtitle}>
            {subtitle}
          </AppText>
        )}
      </View>
      <View style={styles.rightActions}>
        {showWarning && (
          <AppIconButton
            icon={() => (
              <Icon name="alert-outline" size={22} color={colors.warningOrange} />
            )}
            onPress={onWarningPress}
          />
        )}
        {rightAction}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    gap: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.chipInactive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  textWrapWithBack: {
    paddingTop: 6,
  },
  subtitle: {
    marginTop: 4,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
