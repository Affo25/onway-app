import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppButton, AppText, ScreenHeader } from '../../components';
import { shiftDrivers, shiftStats } from '../../data/mockTeamOps';
import { TeamStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';

const statCards = [
  {
    key: 'checkedIn',
    label: 'Checked In',
    value: shiftStats.checkedIn,
    color: colors.success,
    backgroundColor: colors.white,
    borderColor: colors.border,
  },
  {
    key: 'onBreak',
    label: 'On Break',
    value: shiftStats.onBreak,
    color: colors.primary,
    backgroundColor: colors.white,
    borderColor: colors.border,
  },
  {
    key: 'late',
    label: 'Late',
    value: shiftStats.late,
    color: colors.error,
    backgroundColor: colors.errorLight,
    borderColor: colors.errorLight,
  },
  {
    key: 'offline',
    label: 'Offline',
    value: shiftStats.offline,
    color: colors.offline,
    backgroundColor: colors.chipInactive,
    borderColor: colors.chipInactive,
  },
] as const;

function getStatusDotColor(status: string) {
  switch (status) {
    case 'checked_in':
      return colors.success;
    case 'on_break':
      return colors.primary;
    case 'late':
      return colors.error;
    default:
      return colors.offline;
  }
}

function getButtonColors(variant: 'primary' | 'outline' | 'success' | 'danger' | 'muted') {
  switch (variant) {
    case 'primary':
      return { buttonColor: colors.primary, textColor: colors.white, mode: 'contained' as const };
    case 'outline':
      return {
        buttonColor: colors.primaryLight,
        textColor: colors.primary,
        mode: 'contained' as const,
      };
    case 'danger':
      return { buttonColor: colors.error, textColor: colors.white, mode: 'contained' as const };
    case 'muted':
      return {
        buttonColor: colors.chipInactive,
        textColor: colors.textSecondary,
        mode: 'contained' as const,
      };
    default:
      return { buttonColor: colors.success, textColor: colors.white, mode: 'contained' as const };
  }
}

export function DriverShiftsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<TeamStackParamList>>();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Driver Shifts"
        subtitle="Manage team availability and status"
        titleStyle={styles.screenTitle}
        onBack={() => navigation.goBack()}
      />

      <View style={styles.statsGrid}>
        {statCards.map(stat => {
          const isTopRow = stat.key === 'checkedIn' || stat.key === 'onBreak';
          return (
            <View
              key={stat.key}
              style={[
                styles.statCard,
                isTopRow ? styles.statCardTop : styles.statCardBottom,
                {
                  backgroundColor: stat.backgroundColor,
                  borderColor: stat.borderColor,
                },
              ]}>
              <AppText variant="caption" color={colors.textSecondary} style={styles.statLabel}>
                {stat.label}
              </AppText>
              <AppText variant="metricMd" color={stat.color} style={styles.statValue}>
                {stat.value}
              </AppText>
            </View>
          );
        })}
      </View>

      <AppText variant="title" style={styles.sectionTitle}>
        Active Roster
      </AppText>

      {shiftDrivers.map(driver => {
        const dotColor = getStatusDotColor(driver.status);
        const primary = driver.actions.primary;
        const secondary = driver.actions.secondary;

        return (
          <View key={driver.id} style={styles.rosterCard}>
            <View style={styles.rosterHeader}>
              <Avatar.Image
                size={44}
                source={{ uri: driver.avatar }}
                style={styles.avatar}
              />
              <View style={styles.rosterInfo}>
                <AppText variant="bodyMedium" style={styles.driverName}>
                  {driver.name}
                </AppText>
                <View style={styles.statusRow}>
                  <View style={[styles.statusDot, { backgroundColor: dotColor }]} />
                  <AppText variant="caption" color={colors.textSecondary}>
                    {driver.statusText}
                  </AppText>
                </View>
              </View>
            </View>

            <View style={styles.rosterActions}>
              {primary && (
                <AppButton
                  label={primary.label}
                  mode={getButtonColors(primary.variant).mode}
                  buttonColor={getButtonColors(primary.variant).buttonColor}
                  textColor={getButtonColors(primary.variant).textColor}
                  style={[styles.actionBtn, secondary && styles.actionBtnHalf]}
                  contentStyle={styles.btnContent}
                />
              )}
              {secondary && (
                <AppButton
                  label={secondary.label}
                  mode={getButtonColors(secondary.variant).mode}
                  buttonColor={getButtonColors(secondary.variant).buttonColor}
                  textColor={getButtonColors(secondary.variant).textColor}
                  style={[styles.actionBtn, styles.actionBtnHalf]}
                  contentStyle={styles.btnContent}
                />
              )}
            </View>
          </View>
        );
      })}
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    width: '47.5%',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  statCardTop: {
    backgroundColor: colors.white,
    elevation: 0,
    shadowOpacity: 0,
  },
  statCardBottom: {
    elevation: 0,
    shadowOpacity: 0,
  },
  statLabel: {
    marginBottom: 6,
    fontSize: 12,
  },
  statValue: {
    fontSize: 22,
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    marginBottom: 14,
  },
  screenTitle: {
    fontFamily: fonts.bold,
  },
  rosterCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  rosterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  avatar: {
    backgroundColor: colors.primaryLight,
  },
  rosterInfo: {
    flex: 1,
    gap: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  driverName: {
    fontSize: 15,
  },
  rosterActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    borderRadius: 24,
    flex: 1,
  },
  actionBtnHalf: {
    flex: 1,
  },
  btnContent: {
    height: 42,
  },
});
