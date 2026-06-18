import { StyleSheet, View } from 'react-native';
import { Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';
import { MiniBarChart } from './Charts';
import { AppText } from './AppText';

type MetricCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  icon?: string;
  iconColor?: string;
  trend?: string;
  trendPositive?: boolean;
  chart?: 'bars';
  barValues?: number[];
  barInactiveColor?: string;
  barActiveColor?: string;
};

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  iconColor = colors.primary,
  trend,
  trendPositive = true,
  chart,
  barValues = [4, 7, 5, 9, 6],
  barInactiveColor = colors.primarySoft,
  barActiveColor = colors.primary,
}: MetricCardProps) {
  return (
    <Card style={styles.card} mode="outlined" elevation={0}>
      <Card.Content style={styles.content}>
        <View style={styles.headerRow}>
          <AppText variant="caption" color={colors.textSecondary} style={styles.title}>
            {title}
          </AppText>
          {icon && <Icon name={icon} size={18} color={iconColor} />}
        </View>

        <AppText variant="metricMd" style={styles.value}>
          {value}
        </AppText>

        {trend && (
          <View style={styles.trendRow}>
            {trendPositive && (
              <Icon name="arrow-down" size={12} color={colors.success} />
            )}
            <AppText
              variant="caption"
              color={trendPositive ? colors.success : colors.error}
              style={styles.trend}>
              {trend}
            </AppText>
          </View>
        )}

        {subtitle && (
          <AppText variant="caption" color={colors.textMuted} style={styles.subtitle}>
            {subtitle}
          </AppText>
        )}

        {chart === 'bars' && (
          <MiniBarChart
            values={barValues}
            inactiveBarColor={barInactiveColor}
            activeBarColor={barActiveColor}
            height={28}
          />
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: '#FBFAFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  content: {
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  value: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.text,
    marginBottom: 2,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginBottom: 2,
  },
  trend: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 11,
    marginBottom: 4,
  },
});
