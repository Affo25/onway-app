import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppText,
  GradientCard,
  GradientProgressBar,
  MetricCard,
  ScreenHeader,
  TopDriverRow,
} from '../../components';
import { topDrivers } from '../../data/mockDrivers';
import { RootStackParamList, TeamStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';

type Period = 'today' | 'week' | 'month';

const periods: { key: Period; label: string }[] = [
  { key: 'today', label: 'Today' },
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
];

export function TeamPerformanceScreen() {
  const navigation = useNavigation<
    CompositeNavigationProp<
      NativeStackNavigationProp<TeamStackParamList>,
      NativeStackNavigationProp<RootStackParamList>
    >
  >();
  const [period, setPeriod] = useState<Period>('today');

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Team Performance"
        subtitle="monitoring the team performance"
        showWarning
        onWarningPress={() => navigation.navigate('IssueCenter')}
        onBack={
          navigation.canGoBack() ? () => navigation.goBack() : undefined
        }
      />

      <View style={styles.periodTabs}>
        {periods.map(item => {
          const selected = period === item.key;
          return (
            <Pressable
              key={item.key}
              style={[styles.periodTab, selected && styles.periodTabSelected]}
              onPress={() => setPeriod(item.key)}>
              <AppText
                variant="bodyMedium"
                style={[
                  styles.periodTabText,
                  selected && styles.periodTabTextSelected,
                ]}>
                {item.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <GradientCard style={styles.mainCard}>
        <View style={styles.mainCardHeader}>
          <AppText variant="caption" color="rgba(255,255,255,0.75)">
            Total Deliveries Completed
          </AppText>
          <View style={styles.truckIcon}>
            <Icon name="truck-delivery-outline" size={18} color={colors.white} />
          </View>
        </View>

        <View style={styles.metricRow}>
          <AppText variant="metric" color={colors.white}>
            48
          </AppText>
          <AppText variant="title" color="rgba(255,255,255,0.65)" style={styles.target}>
            / 52 Target
          </AppText>
        </View>

        <GradientProgressBar progress={48 / 52} />

        <View style={styles.cardFooter}>
          <AppText variant="caption" color={colors.success} style={styles.onTrack}>
            On track
          </AppText>
          <AppText variant="caption" color="rgba(255,255,255,0.75)">
            +12% vs yesterday
          </AppText>
        </View>
      </GradientCard>

      <View style={styles.metricRowCards}>
        <MetricCard
          title="Avg Time"
          value="22m"
          icon="clock-outline"
          trend="3m faster"
          trendPositive
          chart="bars"
        />
        <View style={styles.metricGap} />
        <MetricCard
          title="Team Rating"
          value="4.8"
          icon="star"
          iconColor={colors.primary}
          subtitle="From 142 reviews"
          chart="bars"
          barValues={[3, 5, 6, 8, 10]}
          barInactiveColor="#FFE8D6"
          barActiveColor={colors.star}
        />
      </View>

      <Pressable
        style={styles.shiftCard}
        onPress={() => navigation.navigate('DriverShifts')}>
        <AppText variant="bodyMedium" style={styles.shiftLabel}>
          Shift Drivers
        </AppText>
        <View style={styles.shiftRight}>
          <AppText variant="bodyMedium" style={styles.shiftCount}>
            12 Drivers
          </AppText>
          <View style={styles.shiftArrowBtn}>
            <Icon name="arrow-right" size={18} color={colors.black} />
          </View>
        </View>
      </Pressable>

      <Pressable
        style={styles.shiftCard}
        onPress={() => navigation.navigate('ActiveDeliveries')}>
        <AppText variant="bodyMedium" style={styles.shiftLabel}>
          Active Deliveries
        </AppText>
        <View style={styles.shiftRight}>
          <AppText variant="bodyMedium" style={styles.shiftCount}>
            3 Routes
          </AppText>
          <View style={styles.shiftArrowBtn}>
            <Icon name="arrow-right" size={18} color={colors.black} />
          </View>
        </View>
      </Pressable>

      <Pressable
        style={styles.shiftCard}
        onPress={() => navigation.navigate('AssignOrder')}>
        <AppText variant="bodyMedium" style={styles.shiftLabel}>
          Assign Order
        </AppText>
        <View style={styles.shiftRight}>
          <AppText variant="bodyMedium" style={styles.shiftCount}>
            2 Pending
          </AppText>
          <View style={styles.shiftArrowBtn}>
            <Icon name="arrow-right" size={18} color={colors.black} />
          </View>
        </View>
      </Pressable>

      <Pressable
        style={styles.shiftCard}
        onPress={() => navigation.navigate('IssueCenter')}>
        <AppText variant="bodyMedium" style={styles.shiftLabel}>
          Issue Center
        </AppText>
        <View style={styles.shiftRight}>
          <AppText variant="bodyMedium" style={styles.shiftCount}>
            2 Issues
          </AppText>
          <View style={styles.shiftArrowBtn}>
            <Icon name="arrow-right" size={18} color={colors.black} />
          </View>
        </View>
      </Pressable>

      <View style={styles.topDriversHeader}>
        <AppText variant="title" style={styles.topDriversTitle}>
          Top Drivers
        </AppText>
        <Pressable style={styles.viewAllBadge}>
          <AppText variant="caption" color={colors.primary} style={styles.viewAll}>
            View all
          </AppText>
        </Pressable>
      </View>

      {topDrivers.map(driver => (
        <Pressable
          key={driver.id}
          style={styles.driverCard}
          onPress={() =>
            navigation.navigate('DriverProfile', { driverId: driver.id })
          }>
          <TopDriverRow driver={driver} style={styles.driverRow} />
        </Pressable>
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
  periodTabs: {
    flexDirection: 'row',
    backgroundColor: colors.primaryLight,
    borderRadius: 999,
    padding: 4,
    marginBottom: 18,
  },
  periodTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 999,
  },
  periodTabSelected: {
    backgroundColor: colors.white,
  },
  periodTabText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
  periodTabTextSelected: {
    fontFamily: fonts.bold,
    color: colors.primary,
  },
  mainCard: {
    marginBottom: 14,
  },
  mainCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  truckIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  target: {
    marginLeft: 6,
    fontSize: 18,
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  onTrack: {
    fontWeight: '600',
    fontSize: 12,
  },
  metricRowCards: {
    flexDirection: 'row',
    marginBottom: 14,
    marginHorizontal: -8,
  },
  metricGap: {
    width: 8,
  },
  shiftCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  shiftLabel: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
  shiftRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shiftCount: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.text,
  },
  shiftArrowBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.chipInactive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topDriversHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  topDriversTitle: {
    fontWeight: '900',
  },
  viewAllBadge: {
    backgroundColor: colors.chipInactive,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 24,
  },
  viewAll: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
  },
  driverCard: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  driverRow: {
    borderBottomWidth: 0,
    paddingVertical: 0,
  },
});
