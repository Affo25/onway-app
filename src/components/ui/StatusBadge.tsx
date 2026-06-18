import { StyleSheet, View } from 'react-native';
import { colors } from '../../theme';
import { AppText } from './AppText';

export type DriverStatus =
  | 'available'
  | 'busy'
  | 'offline'
  | 'on_delivery';

type StatusBadgeProps = {
  status: DriverStatus;
};

const statusConfig: Record<
  DriverStatus,
  { label: string; color: string; bg: string }
> = {
  available: {
    label: 'Available',
    color: colors.available,
    bg: colors.successLight,
  },
  busy: { label: 'Busy', color: colors.busy, bg: colors.errorLight },
  on_delivery: {
    label: 'On Delivery',
    color: colors.onDelivery,
    bg: colors.warningOrangeLight,
  },
  offline: { label: 'Offline', color: colors.offline, bg: '#F3F4F6' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <AppText variant="caption" color={config.color} style={styles.label}>
        {config.label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    gap: 5,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontWeight: '600',
    fontSize: 11,
  },
});
