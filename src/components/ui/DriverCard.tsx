import { StyleSheet, View, Pressable } from 'react-native';
import { Avatar, Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';
import { DriverStatus } from './StatusBadge';
import { AppButton, AppIconButton } from './AppButton';
import { AppText } from './AppText';
import { RatingBadge } from './RatingBadge';
import { StatusBadge } from './StatusBadge';

export type DriverData = {
  id: string;
  name: string;
  avatar?: string;
  status: DriverStatus;
  rating: number;
  location?: string;
  earnings?: string;
  orders?: number;
  rank?: number;
};

type DriverListCardProps = {
  driver: DriverData;
  onMessage?: () => void;
  onCall?: () => void;
  onMore?: () => void;
  onPress?: () => void;
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2);
}

export function DriverListCard({
  driver,
  onMessage,
  onCall,
  onMore,
  onPress,
}: DriverListCardProps) {
  return (
    <Card style={styles.card} mode="outlined" elevation={0}>
      <Pressable onPress={onPress}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.topRow}>
            {driver.avatar ? (
              <Avatar.Image
                size={46}
                source={{ uri: driver.avatar }}
                style={styles.avatar}
              />
            ) : (
              <Avatar.Text
                size={46}
                label={getInitials(driver.name)}
                style={styles.avatar}
                labelStyle={styles.avatarLabel}
              />
            )}
            <View style={styles.info}>
              <AppText variant="bodyMedium" style={styles.name}>
                {driver.name}
              </AppText>
              <StatusBadge status={driver.status} />
            </View>
            <View style={styles.ratingWrap}>
              <RatingBadge rating={driver.rating} />
            </View>
          </View>

          {(driver.location || driver.earnings) && (
            <View style={styles.middleRow}>
              {driver.location && (
                <View style={styles.locationRow}>
                  <Icon name="map-marker-outline" size={14} color={colors.textMuted} />
                  <AppText variant="caption" color={colors.textSecondary}>
                    {driver.location}
                  </AppText>
                </View>
              )}
              {driver.earnings && (
                <View style={styles.earningsRow}>
                  <Icon name="wallet-outline" size={14} color={colors.textMuted} />
                  <AppText variant="bodyMedium" style={styles.earnings}>
                    {driver.earnings}
                  </AppText>
                </View>
              )}
            </View>
          )}
        </Card.Content>
      </Pressable>

      <View style={styles.actions}>
        <AppButton
          label="Message"
          mode="contained"
          icon="message-text-outline"
          onPress={onMessage}
          style={styles.messageBtn}
          contentStyle={styles.messageBtnContent}
          labelStyle={styles.messageLabel}
          buttonColor={colors.primary}
          textColor={colors.white}
        />
        <AppIconButton
          icon="phone-outline"
          onPress={onCall}
          style={styles.phoneBtn}
          iconColor={colors.black}
          size={22}
        />
        <AppIconButton
          icon="dots-horizontal"
          onPress={onMore}
          style={styles.moreBtn}
          iconColor={colors.black}
          size={22}
        />
      </View>
    </Card>
  );
}

type TopDriverRowProps = {
  driver: DriverData;
  style?: object;
};

export function TopDriverRow({ driver, style }: TopDriverRowProps) {
  return (
    <View style={[styles.topDriverRow, style]}>
      <View style={styles.rankCircle}>
        <AppText variant="caption" color={colors.textSecondary} style={styles.rankText}>
          {driver.rank}
        </AppText>
      </View>
      {driver.avatar ? (
        <Avatar.Image
          size={38}
          source={{ uri: driver.avatar }}
          style={styles.topAvatar}
        />
      ) : (
        <Avatar.Text
          size={38}
          label={getInitials(driver.name)}
          style={styles.topAvatar}
          labelStyle={styles.topAvatarLabel}
        />
      )}
      <View style={styles.topDriverInfo}>
        <AppText variant="bodyMedium" style={styles.topName}>
          {driver.name}
        </AppText>
        <AppText variant="caption" color={colors.textMuted}>
          {driver.orders} Orders
        </AppText>
      </View>
      <RatingBadge rating={driver.rating} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginBottom: 14,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    borderWidth: 0.7,
    borderColor: colors.border,
  },
  cardContent: {
    paddingTop: 18,
    paddingBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    backgroundColor: colors.primaryLight,
    alignSelf: 'center',
  },
  avatarLabel: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  info: {
    flex: 1,
    gap: 5,
    justifyContent: 'center',
  },
  ratingWrap: {
    justifyContent: 'center',
    alignSelf: 'center',
  },
  name: {
    fontWeight: '700',
    fontSize: 15,
  },
  middleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  earningsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  earnings: {
    fontWeight: '600',
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 8,
  },
  messageBtn: {
    flex: 1,
    borderRadius: 28,
  },
  messageBtnContent: {
    height: 42,
  },
  messageLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  phoneBtn: {
    borderRadius: 28,
    backgroundColor: colors.chipInactive,
  },
  moreBtn: {
    borderRadius: 28,
    backgroundColor: colors.chipInactive,
  },
  topDriverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rankCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.chipInactive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
  },
  topAvatar: {
    backgroundColor: colors.chipInactive,
  },
  topAvatarLabel: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  topDriverInfo: {
    flex: 1,
  },
  topName: {
    fontWeight: '600',
  },
});
