import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../../theme';

type MiniBarChartProps = {
  values: number[];
  inactiveBarColor?: string;
  activeBarColor?: string;
  height?: number;
};

export function MiniBarChart({
  values,
  inactiveBarColor = colors.primarySoft,
  activeBarColor = colors.primary,
  height = 32,
}: MiniBarChartProps) {
  const max = Math.max(...values, 1);

  return (
    <View style={[styles.container, { height }]}>
      {values.map((value, index) => (
        <View
          key={index}
          style={[
            styles.bar,
            {
              height: Math.max(6, (value / max) * height),
              backgroundColor:
                index === values.length - 1 ? activeBarColor : inactiveBarColor,
            },
          ]}
        />
      ))}
    </View>
  );
}

type StarDistributionProps = {
  values?: number[];
};

export function StarDistribution({
  values = [3, 5, 8, 12, 18],
}: StarDistributionProps) {
  const max = Math.max(...values, 1);

  return (
    <View style={styles.starDist}>
      {values.map((value, index) => (
        <View
          key={index}
          style={[
            styles.starBar,
            {
              width: `${(value / max) * 100}%`,
              backgroundColor:
                index >= 3 ? colors.primary : colors.primarySoft,
            },
          ]}
        />
      ))}
    </View>
  );
}

type GradientProgressBarProps = {
  progress: number;
  height?: number;
};

export function GradientProgressBar({
  progress,
  height = 8,
}: GradientProgressBarProps) {
  const clamped = Math.min(Math.max(progress, 0), 1);

  return (
    <View style={[styles.progressTrack, { height, borderRadius: height / 2 }]}>
      <LinearGradient
        colors={[colors.progressGradientStart, colors.progressGradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.progressFill, { width: `${clamped * 100}%`, borderRadius: height / 2 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    marginTop: 8,
  },
  bar: {
    flex: 1,
    borderRadius: 4,
    minHeight: 6,
  },
  starDist: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 8,
  },
  starBar: {
    height: 6,
    borderRadius: 3,
    minWidth: 8,
  },
  progressTrack: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    overflow: 'hidden',
    width: '100%',
  },
  progressFill: {
    height: '100%',
  },
});
