import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppButton, AppText, ScreenHeader } from '../../components';
import { activeDeliveries, ActiveDelivery, DeliveryStatus } from '../../data/mockTeamOps';
import { TeamStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';

type FilterTab = DeliveryStatus;

const filters: { key: FilterTab; label: string; dot?: boolean }[] = [
  { key: 'pickup', label: 'Pickup' },
  { key: 'on_way', label: 'On Way' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'delayed', label: 'Delayed', dot: true },
];

function getActiveStepIndex(stage: ActiveDelivery['progressStage']) {
  switch (stage) {
    case 'pickup':
      return 0;
    case 'on_route':
    case 'waiting':
      return 1;
    case 'delivered':
      return 2;
    default:
      return 0;
  }
}

function DeliveryProgressBar({
  labels,
  stage,
  isDelayed,
}: {
  labels: [string, string, string];
  stage: ActiveDelivery['progressStage'];
  isDelayed?: boolean;
}) {
  const activeIndex = getActiveStepIndex(stage);
  const accentColor = isDelayed ? colors.error : colors.primary;
  const trackColor = isDelayed ? colors.errorLight : colors.primaryLight;
  const fillPercent = ((activeIndex + 0.5) / labels.length) * 100;

  return (
    <View style={styles.progressWrap}>
      <View style={styles.progressLabels}>
        {labels.map((label, index) => {
          const isActive = index === activeIndex;
          return (
            <AppText
              key={label}
              variant="caption"
              color={isActive ? accentColor : colors.textMuted}
              style={[styles.progressLabel, isActive && styles.progressLabelActive]}>
              {label}
            </AppText>
          );
        })}
      </View>
      <View style={[styles.progressTrack, { backgroundColor: trackColor }]}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${fillPercent}%`,
              backgroundColor: accentColor,
            },
          ]}
        />
      </View>
    </View>
  );
}

function FilterChip({
  label,
  selected,
  dot,
  onPress,
}: {
  label: string;
  selected: boolean;
  dot?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected ? styles.chipActive : styles.chipInactive]}>
      <AppText
        variant="bodyMedium"
        color={selected ? colors.white : colors.black}
        style={styles.chipText}>
        {label}
      </AppText>
      {dot && !selected && <View style={styles.chipDot} />}
    </Pressable>
  );
}

export function ActiveDeliveriesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<TeamStackParamList>>();
  const [filter, setFilter] = useState<FilterTab>('pickup');

  const filtered = activeDeliveries.filter(
    d => filter === 'pickup' || d.status === filter,
  );
  const displayList = filter === 'pickup' ? activeDeliveries : filtered;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Active Deliveries"
        subtitle="Monitoring 3 ongoing routes"
        titleStyle={styles.screenTitle}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}>
        {filters.map(item => (
          <FilterChip
            key={item.key}
            label={item.label}
            selected={filter === item.key}
            dot={item.dot}
            onPress={() => setFilter(item.key)}
          />
        ))}
      </ScrollView>

      {displayList.map(delivery => {
        const isDelayed = delivery.status === 'delayed';
        return (
          <View key={delivery.id} style={styles.deliveryCard}>
            {isDelayed && (
              <View style={styles.delayedBadge}>
                <Icon name="alert-outline" size={14} color={colors.error} />
                <AppText variant="label" color={colors.error} style={styles.delayedBadgeText}>
                  Delayed
                </AppText>
              </View>
            )}

            <View style={styles.cardInner}>
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <AppText variant="label" color={colors.textMuted} style={styles.orderLabel}>
                  ORDER {delivery.orderId}
                </AppText>
                <AppText variant="title" style={styles.restaurantName}>
                  {delivery.restaurant}
                </AppText>
              </View>
              {!isDelayed && (
                <View style={styles.cardHeaderRight}>
                  {delivery.timeRemaining && (
                    <AppText variant="bodyMedium" color={colors.primary} style={styles.timeRemaining}>
                      {delivery.timeRemaining}
                    </AppText>
                  )}
                  <AppText variant="caption" color={colors.textMuted}>
                    ETA {delivery.eta}
                  </AppText>
                </View>
              )}
            </View>

            <View style={styles.divider} />

            <View style={styles.driverSection}>
              <View style={styles.driverLeft}>
                <Avatar.Image
                  size={40}
                  source={{ uri: delivery.driverAvatar }}
                  style={styles.driverAvatar}
                />
                <View>
                  <AppText variant="bodyMedium" style={styles.driverName}>
                    {delivery.driverName}
                  </AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    Driver
                  </AppText>
                </View>
              </View>
              <View style={styles.driverRight}>
                <AppText variant="bodyMedium" style={styles.areaName}>
                  {delivery.area}
                </AppText>
                {isDelayed && delivery.delayText ? (
                  <AppText variant="caption" color={colors.error} style={styles.delayText}>
                    {delivery.delayText}
                  </AppText>
                ) : (
                  <AppText variant="caption" color={colors.textMuted}>
                    Customer Area
                  </AppText>
                )}
              </View>
            </View>

            <DeliveryProgressBar
              labels={delivery.progressLabels}
              stage={delivery.progressStage}
              isDelayed={isDelayed}
            />

            {isDelayed ? (
              <AppButton
                label="Contact Driver"
                mode="contained"
                buttonColor={colors.errorLight}
                textColor={colors.error}
                style={styles.actionBtn}
                contentStyle={styles.actionBtnContent}
                labelStyle={styles.actionBtnLabel}
              />
            ) : (
              <AppButton
                label="Track Route"
                mode="contained"
                buttonColor={colors.primaryLight}
                textColor={colors.primary}
                style={styles.actionBtn}
                contentStyle={styles.actionBtnContent}
                labelStyle={styles.actionBtnLabel}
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
  screenTitle: {
    fontFamily: fonts.bold,
  },
  chips: {
    gap: 8,
    marginBottom: 20,
    paddingRight: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    minHeight: 28,
    borderRadius: 16,
    gap: 4,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipInactive: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: {
    fontSize: 12,
    lineHeight: 16,
  },
  chipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.error,
  },
  deliveryCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
    overflow: 'hidden',
  },
  cardInner: {
    padding: 20,
  },
  delayedBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.errorLight,
    borderBottomLeftRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    zIndex: 1,
  },
  delayedBadgeText: {
    fontFamily: fonts.semiBold,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardHeaderLeft: {
    flex: 1,
    gap: 4,
  },
  cardHeaderRight: {
    alignItems: 'flex-end',
    gap: 2,
    paddingTop: 2,
  },
  orderLabel: {
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    fontSize: 11,
  },
  restaurantName: {
    fontWeight: '900',
    fontSize: 18,
  },
  timeRemaining: {
    fontFamily: fonts.bold,
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 16,
  },
  driverSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  driverLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  driverRight: {
    alignItems: 'flex-end',
    gap: 2,
  },
  driverAvatar: {
    backgroundColor: colors.primaryLight,
  },
  driverName: {
    fontWeight: '900',
    fontSize: 14,
  },
  areaName: {
    fontFamily: fonts.bold,
    fontSize: 14,
  },
  delayText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
  },
  progressWrap: {
    marginBottom: 18,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressLabel: {
    fontSize: 11,
  },
  progressLabelActive: {
    fontFamily: fonts.semiBold,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  actionBtn: {
    borderRadius: 24,
  },
  actionBtnContent: {
    height: 48,
  },
  actionBtnLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
  },
});
