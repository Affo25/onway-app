import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppButton, AppText, ScreenHeader } from '../../components';
import { assignOrderData, RecommendedDriver } from '../../data/mockTeamOps';
import { TeamStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2);
}

function WorkloadBar({ filled }: { filled: number }) {
  return (
    <View style={styles.workloadBar}>
      {[0, 1, 2].map(index => (
        <View
          key={index}
          style={[
            styles.workloadSegment,
            index < filled ? styles.workloadFilled : styles.workloadEmpty,
          ]}
        />
      ))}
    </View>
  );
}

function DriverAvatar({
  driver,
}: {
  driver: RecommendedDriver;
}) {
  const isOnline = driver.status !== 'idle';

  return (
    <View style={styles.avatarWrap}>
      {driver.avatar ? (
        <Avatar.Image size={48} source={{ uri: driver.avatar }} style={styles.avatar} />
      ) : (
        <Avatar.Text
          size={48}
          label={getInitials(driver.name)}
          style={styles.avatar}
          labelStyle={styles.avatarLabel}
        />
      )}
      <View
        style={[
          styles.statusDot,
          isOnline ? styles.statusDotOnline : styles.statusDotIdle,
        ]}
      />
    </View>
  );
}

function RecommendedDriverCard({ driver }: { driver: RecommendedDriver }) {
  const isTopMatch = !!driver.topMatch;
  const workloadLabel =
    driver.orders === 0 ? 'Idle' : `${driver.orders} Order${driver.orders > 1 ? 's' : ''}`;

  return (
    <View style={[styles.driverCard, isTopMatch && styles.driverCardTop]}>
      <View style={styles.driverRow}>
        <DriverAvatar driver={driver} />
        <View style={styles.driverInfo}>
          <AppText variant="bodyMedium" style={styles.driverName}>
            {driver.name}
          </AppText>
          <View style={styles.distanceRow}>
            <Icon name="map-marker-outline" size={13} color={colors.textMuted} />
            <AppText variant="caption" color={colors.textMuted} style={styles.distanceText}>
              {driver.distance}
            </AppText>
          </View>
        </View>
        <View style={styles.driverMeta}>
          {isTopMatch && (
            <View style={styles.topMatchBadge}>
              <AppText variant="label" color={colors.white} style={styles.topMatchText}>
                Top Match
              </AppText>
            </View>
          )}
          <AppText variant="bodyMedium" style={styles.etaValue}>
            ETA: {driver.eta}
          </AppText>
        </View>
      </View>

      <View style={styles.workloadRow}>
        <WorkloadBar filled={Math.min(driver.orders, 3)} />
        <AppText variant="caption" color={colors.textMuted} style={styles.workloadLabel}>
          {workloadLabel}
        </AppText>
      </View>

      {isTopMatch ? (
        <AppButton
          label="Assign"
          gradient
          icon="check-circle-outline"
          fullWidth
          style={styles.assignBtnTop}
          contentStyle={styles.assignBtnContent}
          labelStyle={styles.assignBtnLabelTop}
          gradientColors={[colors.primary, '#9B7BFF', colors.white]}
          gradientLocations={[0, 0.6, 1]}
        />
      ) : (
        <AppButton
          label="Assign"
          mode="contained"
          fullWidth
          buttonColor={colors.primaryLight}
          textColor={colors.primary}
          style={styles.assignBtnStandard}
          contentStyle={styles.assignBtnContent}
          labelStyle={styles.assignBtnLabelStandard}
        />
      )}
    </View>
  );
}

export function AssignOrderScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<TeamStackParamList>>();
  const order = assignOrderData;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Assign Order"
        subtitle="assign order to drivers"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View style={styles.restaurantRow}>
            <View style={styles.restaurantIcon}>
              <Icon name="silverware-fork-knife" size={18} color={colors.white} />
            </View>
            <View>
              <AppText variant="bodyMedium" style={styles.restaurantName}>
                {order.restaurant}
              </AppText>
              <AppText variant="caption" style={styles.orderId}>
                Order {order.orderId}
              </AppText>
            </View>
          </View>
          <View style={styles.amountBadge}>
            <AppText variant="bodyMedium" style={styles.amount}>
              {order.amount}
            </AppText>
          </View>
        </View>

        <View style={styles.timeline}>
          <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, styles.pickupDot]} />
              <View style={styles.timelineLine} />
            </View>
            <View style={styles.timelineContent}>
              <AppText variant="caption" style={styles.timelineLabel}>
                PICKUP
              </AppText>
              <AppText variant="bodyMedium" style={styles.timelineText}>
                {order.pickup}
              </AppText>
            </View>
          </View>
          <View style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <View style={[styles.timelineDot, styles.dropoffDot]} />
            </View>
            <View style={styles.timelineContent}>
              <AppText variant="caption" style={styles.timelineLabel}>
                DROP-OFF
              </AppText>
              <AppText variant="bodyMedium" style={styles.timelineText}>
                {order.dropoff}
              </AppText>
            </View>
          </View>
        </View>

        <View style={styles.orderDivider} />

        <View style={styles.orderFooter}>
          <View style={styles.footerItem}>
            <Icon name="clock-outline" size={15} color={colors.black} />
            <AppText variant="caption" style={styles.footerText}>
              Prep: {order.prepTime}
            </AppText>
          </View>
          <View style={styles.footerItem}>
            <Icon name="information-outline" size={15} color={colors.black} />
            <AppText variant="caption" style={styles.footerText}>
              Ready in {order.readyIn}
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <AppText variant="title" style={styles.sectionTitle}>
          Recommended Drivers
        </AppText>
        <AppText variant="bodyMedium" color={colors.primary} style={styles.sortLink}>
          Sorted by Match
        </AppText>
      </View>

      {order.recommendedDrivers.map(driver => (
        <RecommendedDriverCard key={driver.id} driver={driver} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 24,
  },
  orderCard: {
    backgroundColor: '#FFCC00',
    borderRadius: 28,
    padding: 18,
    marginBottom: 22,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  restaurantRow: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
    alignItems: 'center',
  },
  restaurantIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restaurantName: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.black,
  },
  orderId: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.black,
    marginTop: 2,
  },
  amountBadge: {
    backgroundColor: 'rgba(255,255,255,0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  amount: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.black,
  },
  timeline: {
    marginBottom: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 12,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 16,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  pickupDot: {
    backgroundColor: colors.black,
    borderWidth: 2,
    borderColor: colors.white,
  },
  dropoffDot: {
    backgroundColor: colors.black,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    minHeight: 30,
    marginVertical: 4,
    borderLeftWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.white,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 14,
    gap: 3,
  },
  timelineLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 10,
    letterSpacing: 0.6,
    color: colors.black,
    opacity: 0.75,
  },
  timelineText: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.black,
  },
  orderDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.12)',
    marginBottom: 12,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.black,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: fonts.bold,
  },
  sortLink: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
  },
  driverCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  driverCardTop: {
    backgroundColor: '#FBFAFF',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    backgroundColor: colors.primaryLight,
  },
  avatarLabel: {
    color: colors.primary,
    fontSize: 14,
    fontFamily: fonts.semiBold,
  },
  statusDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.white,
  },
  statusDotOnline: {
    backgroundColor: colors.success,
  },
  statusDotIdle: {
    backgroundColor: colors.textMuted,
  },
  driverInfo: {
    flex: 1,
    gap: 4,
    paddingTop: 2,
  },
  driverName: {
    fontFamily: fonts.bold,
    fontSize: 15,
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  distanceText: {
    fontSize: 12,
  },
  driverMeta: {
    alignItems: 'flex-end',
    gap: 6,
    paddingTop: 2,
  },
  topMatchBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  topMatchText: {
    fontFamily: fonts.semiBold,
    fontSize: 10,
  },
  etaValue: {
    fontFamily: fonts.bold,
    fontSize: 13,
  },
  workloadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  workloadBar: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
  },
  workloadSegment: {
    flex: 1,
    height: 8,
    borderRadius: 4,
  },
  workloadFilled: {
    backgroundColor: colors.success,
  },
  workloadEmpty: {
    backgroundColor: colors.primarySoft,
  },
  workloadLabel: {
    fontFamily: fonts.medium,
    fontSize: 12,
    minWidth: 56,
    textAlign: 'right',
  },
  assignBtnTop: {
    borderRadius: 999,
    overflow: 'hidden',
  },
  assignBtnStandard: {
    borderRadius: 999,
  },
  assignBtnContent: {
    height: 46,
  },
  assignBtnLabelTop: {
    fontFamily: fonts.bold,
    fontSize: 15,
  },
  assignBtnLabelStandard: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
  },
});
