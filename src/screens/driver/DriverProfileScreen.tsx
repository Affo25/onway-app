import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Card, Portal } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppButton,
  AppText,
  GradientCard,
  StatusBadge,
} from '../../components';
import { teamDrivers } from '../../data/mockDrivers';
import { RootStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';
import { ReassignOrderSheet } from './ReassignOrderSheet';

const topPerformanceStats = [
  {
    label: 'Orders',
    value: '15',
    icon: 'package-variant-closed',
    color: colors.primary,
  },
  {
    label: 'Earning',
    value: '23,000',
    icon: 'wallet-outline',
    color: colors.success,
  },
  {
    label: 'Ratings',
    value: '4.9',
    icon: 'star-outline',
    color: colors.star,
  },
] as const;

const avgDeliveryStat = {
  label: 'Avg Delivery Time',
  value: '22m',
  icon: 'clock-outline',
  color: colors.primary,
};

const currentStatusConfig = {
  available: { label: 'Available', dot: colors.success },
  busy: { label: 'Busy', dot: colors.error },
  on_delivery: { label: 'On Delivery', dot: colors.warningOrange },
  offline: { label: 'Offline', dot: colors.textMuted },
} as const;

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2);
}

export function DriverProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'DriverProfile'>>();
  const [showReassign, setShowReassign] = useState(false);

  const driver =
    teamDrivers.find(d => d.id === route.params.driverId) ?? teamDrivers[0];
  const statusInfo = currentStatusConfig[driver.status];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.circleBtn}
            hitSlop={8}>
            <Icon name="arrow-left" size={20} color={colors.text} />
          </Pressable>
          {driver.avatar ? (
            <Avatar.Image
              size={50}
              source={{ uri: driver.avatar }}
              style={styles.avatar}
            />
          ) : (
            <Avatar.Text
              size={50}
              label={getInitials(driver.name)}
              style={styles.avatar}
              labelStyle={styles.avatarLabel}
            />
          )}
          <View style={styles.headerInfo}>
            <AppText variant="title" style={styles.driverName}>
              {driver.name}
            </AppText>
            <StatusBadge status={driver.status} />
          </View>
          <View style={styles.headerActions}>
            <Pressable style={styles.circleBtn} hitSlop={8}>
              <Icon name="message-outline" size={20} color={colors.text} />
            </Pressable>
            <Pressable style={styles.circleBtn} hitSlop={8}>
              <Icon name="phone-outline" size={20} color={colors.text} />
            </Pressable>
          </View>
        </View>

        <GradientCard style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={styles.statusLeft}>
              <AppText variant="caption" color="rgba(255,255,255,0.75)">
                Current Status
              </AppText>
              <View style={styles.currentStatusRow}>
                <View style={[styles.statusDot, { backgroundColor: statusInfo.dot }]} />
                <AppText variant="bodyMedium" color={colors.white} style={styles.currentStatusText}>
                  {statusInfo.label}
                </AppText>
              </View>
            </View>
            <View style={styles.orderBadge}>
              <AppText variant="caption" color={colors.white} style={styles.orderBadgeText}>
                #ORD-2048
              </AppText>
            </View>
          </View>
          <View style={styles.statusMetrics}>
            <View style={styles.statusMetric}>
              <AppText variant="caption" color="rgba(255,255,255,0.65)">
                Distance
              </AppText>
              <AppText variant="bodyMedium" color={colors.white} style={styles.metricValue}>
                1.8 km
              </AppText>
            </View>
            <View style={styles.statusDivider} />
            <View style={styles.statusMetric}>
              <AppText variant="caption" color="rgba(255,255,255,0.65)">
                ETA
              </AppText>
              <AppText variant="bodyMedium" color={colors.white} style={styles.metricValue}>
                12 min
              </AppText>
            </View>
          </View>
        </GradientCard>

        <AppText variant="label" color={colors.textMuted} style={styles.performanceTitle}>
          TODAY'S PERFORMANCE
        </AppText>

        <View style={styles.statsRow}>
          {topPerformanceStats.map(stat => (
            <View key={stat.label} style={styles.statCard}>
              <View style={styles.statHeader}>
                <Icon name={stat.icon} size={16} color={stat.color} />
                <AppText variant="caption" color={stat.color} style={styles.statLabel}>
                  {stat.label}
                </AppText>
              </View>
              <AppText variant="metricMd" style={styles.statValue}>
                {stat.value}
              </AppText>
            </View>
          ))}
        </View>

        <View style={styles.avgCard}>
          <View style={styles.avgLeft}>
            <Icon name={avgDeliveryStat.icon} size={18} color={avgDeliveryStat.color} />
            <AppText variant="bodyMedium" color={colors.textSecondary} style={styles.avgLabel}>
              {avgDeliveryStat.label}
            </AppText>
          </View>
          <AppText variant="bodyMedium" style={styles.avgValue}>
            {avgDeliveryStat.value}
          </AppText>
        </View>

        <AppText variant="title" style={styles.sectionTitle}>
          Active Assignment
        </AppText>
        <View style={styles.assignmentCard}>
          <View style={styles.assignmentHeader}>
            <View style={styles.restaurantRow}>
              <View style={styles.restaurantAvatar}>
                <Icon name="silverware-fork-knife" size={16} color={colors.primary} />
              </View>
              <View style={styles.restaurantInfo}>
                <AppText variant="bodyMedium" style={styles.restaurant}>
                  The Grill
                </AppText>
                <AppText variant="caption" color={colors.textSecondary}>
                  Customer: Ahmed J.
                </AppText>
              </View>
            </View>
            <View style={styles.valueColumn}>
              <AppText variant="bodyMedium" style={styles.orderValue}>
                4,000 IQD
              </AppText>
              <AppText variant="caption" color={colors.textSecondary} style={styles.valueLabel}>
                Value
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
                <AppText variant="caption" color={colors.textMuted}>
                  Pickup
                </AppText>
                <AppText variant="bodyMedium" style={styles.timelineText}>
                  Bakhtyari
                </AppText>
              </View>
            </View>
            <View style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={[styles.timelineDot, styles.dropoffDot]} />
              </View>
              <View style={styles.timelineContent}>
                <AppText variant="caption" color={colors.textMuted}>
                  Drop-off
                </AppText>
                <AppText variant="bodyMedium" style={styles.timelineText}>
                  Ashty Street
                </AppText>
              </View>
            </View>
          </View>

          <AppButton
            label="View Map"
            mode="outlined"
            icon="map-marker-outline"
            buttonColor={colors.white}
            textColor={colors.text}
            style={styles.mapBtn}
            contentStyle={styles.mapBtnContent}
            labelStyle={styles.mapBtnLabel}
          />
        </View>
      </ScrollView>

      <View style={styles.bottomActions}>
        <AppButton
          label="Reassign"
          mode="contained"
          icon="plus"
          onPress={() => setShowReassign(true)}
          style={styles.reassignBtn}
          contentStyle={styles.bottomBtnContent}
          textColor={colors.reassignText}
          buttonColor={colors.reassignBg}
        />
        <AppButton
          label="Mark Break"
          mode="contained"
          icon="coffee-outline"
          buttonColor={colors.black}
          style={styles.breakBtn}
          contentStyle={styles.bottomBtnContent}
        />
      </View>

      <Portal>
        <ReassignOrderSheet
          visible={showReassign}
          onDismiss={() => setShowReassign(false)}
          currentDriver="Alex Chen"
        />
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.chipInactive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    backgroundColor: colors.chipInactive,
  },
  avatarLabel: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 17,
  },
  headerInfo: {
    flex: 1,
    gap: 5,
  },
  driverName: {
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  statusCard: {
    marginBottom: 22,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  statusLeft: {
    gap: 6,
  },
  currentStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  currentStatusText: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
  },
  orderBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  orderBadgeText: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
  },
  statusMetrics: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusMetric: {
    flex: 1,
    gap: 2,
  },
  statusDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: 16,
  },
  metricValue: {
    fontWeight: '700',
  },
  sectionTitle: {
    marginBottom: 12,
    fontFamily: fonts.bold,
  },
  performanceTitle: {
    letterSpacing: 0.8,
    marginBottom: 12,
    fontFamily: fonts.semiBold,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: colors.white,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 10,
  },
  statValue: {
    fontSize: 22,
    fontFamily: fonts.bold,
    color: colors.text,
  },
  statLabel: {
    fontSize: 11,
    fontFamily: fonts.semiBold,
  },
  avgCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 22,
  },
  avgLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  avgLabel: {
    fontSize: 13,
  },
  avgValue: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.text,
  },
  assignmentCard: {
    borderRadius: 20,
    backgroundColor: colors.white,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.primaryLight,
  },
  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  restaurantRow: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
    alignItems: 'center',
  },
  restaurantAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restaurantInfo: {
    flex: 1,
    gap: 1,
  },
  restaurant: {
    fontFamily: fonts.bold,
    fontSize: 14,
  },
  valueColumn: {
    alignItems: 'flex-end',
    gap: 2,
  },
  orderValue: {
    fontFamily: fonts.bold,
    color: colors.text,
    fontSize: 14,
  },
  valueLabel: {
    fontSize: 11,
  },
  timeline: {
    marginBottom: 10,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 10,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 12,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pickupDot: {
    backgroundColor: colors.primarySoft,
  },
  dropoffDot: {
    backgroundColor: colors.primary,
  },
  timelineLine: {
    width: 1,
    flex: 1,
    minHeight: 20,
    marginVertical: 2,
    borderLeftWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.textMuted,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 8,
    gap: 1,
  },
  timelineText: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
  },
  mapBtn: {
    alignSelf: 'flex-end',
    borderColor: colors.border,
    borderRadius: 20,
    backgroundColor: colors.white,
  },
  mapBtnContent: {
    height: 38,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  mapBtnLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    marginVertical: 0,
    textAlign: 'center',
  },
  bottomActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 10,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  reassignBtn: {
    flex: 1,
    borderRadius: 28,
  },
  breakBtn: {
    flex: 1,
    borderRadius: 28,
  },
  bottomBtnContent: {
    height: 52,
  },
});
