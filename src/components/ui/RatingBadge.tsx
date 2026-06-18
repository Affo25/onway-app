import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme';
import { AppText } from './AppText';

type RatingBadgeProps = {
  rating: string | number;
  light?: boolean;
};

export function RatingBadge({ rating, light = false }: RatingBadgeProps) {
  return (
    <View style={[styles.badge, light && styles.badgeLight]}>
      <Icon name="star" size={11} color={colors.star} />
      <AppText
        variant="caption"
        color={light ? colors.white : colors.text}
        style={styles.text}>
        {rating}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.starBg,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 3,
  },
  badgeLight: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  text: {
    fontWeight: '700',
    fontSize: 12,
  },
});
