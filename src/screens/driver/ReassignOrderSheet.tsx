import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Modal } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppButton, AppText } from '../../components';
import {
  availableDriversForReassign,
  teamDrivers,
} from '../../data/mockDrivers';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';

type ReassignOrderSheetProps = {
  visible: boolean;
  onDismiss: () => void;
  currentDriver: string;
};

const reasons = [
  'Vehicle issue',
  'Emergency',
  'Driver unavailable',
  'Route optimization',
];

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2);
}

function DriverAvatar({
  name,
  avatar,
  size,
  style,
  labelStyle,
}: {
  name: string;
  avatar?: string;
  size: number;
  style?: object;
  labelStyle?: object;
}) {
  if (avatar) {
    return <Avatar.Image size={size} source={{ uri: avatar }} style={style} />;
  }

  return (
    <Avatar.Text
      size={size}
      label={getInitials(name)}
      style={style}
      labelStyle={labelStyle}
    />
  );
}

export function ReassignOrderSheet({
  visible,
  onDismiss,
  currentDriver,
}: ReassignOrderSheetProps) {
  const [reason, setReason] = useState('Vehicle issue');
  const [selectedDriver, setSelectedDriver] = useState(
    availableDriversForReassign[0].id,
  );
  const [showReasonPicker, setShowReasonPicker] = useState(false);

  const currentDriverData = teamDrivers.find(d => d.name === currentDriver);

  return (
    <Modal
      visible={visible}
      onDismiss={onDismiss}
      contentContainerStyle={styles.modal}>
      <View style={styles.handle} />

      <AppText variant="title" style={styles.title}>
        Reassign Order
      </AppText>
      <AppText variant="subHeader" color={colors.textSecondary} style={styles.subtitle}>
        Choose another available driver for this order.
      </AppText>

      <AppText variant="label" color={colors.textMuted} style={styles.sectionLabel}>
        CURRENT DRIVER
      </AppText>
      <View style={styles.currentDriverCard}>
        <DriverAvatar
          name={currentDriver}
          avatar={currentDriverData?.avatar}
          size={44}
          style={styles.avatar}
          labelStyle={styles.avatarLabel}
        />
        <View style={styles.currentDriverInfo}>
          <AppText variant="bodyMedium" style={styles.driverName}>
            {currentDriver}
          </AppText>
          <View style={styles.warningRow}>
            <Icon name="alert-outline" size={14} color={colors.error} />
            <AppText variant="caption" color={colors.error} style={styles.warningText}>
              Vehicle Issue Reported
            </AppText>
          </View>
        </View>
      </View>

      <AppText variant="label" color={colors.textMuted} style={styles.sectionLabel}>
        REASON FOR REASSIGNMENT
      </AppText>
      <Pressable onPress={() => setShowReasonPicker(!showReasonPicker)}>
        <View style={styles.reasonField}>
          <AppText variant="body" style={styles.reasonText}>
            {reason}
          </AppText>
          <Icon name="chevron-down" size={20} color={colors.textMuted} />
        </View>
      </Pressable>

      {showReasonPicker && (
        <View style={styles.reasonList}>
          {reasons.map(item => (
            <Pressable
              key={item}
              style={styles.reasonItem}
              onPress={() => {
                setReason(item);
                setShowReasonPicker(false);
              }}>
              <AppText variant="body" style={styles.reasonItemText}>
                {item}
              </AppText>
            </Pressable>
          ))}
        </View>
      )}

      <View style={styles.driversHeader}>
        <AppText variant="label" color={colors.textMuted} style={styles.sectionLabelInline}>
          AVAILABLE DRIVERS
        </AppText>
        <AppText variant="caption" color={colors.primary} style={styles.nearbyCount}>
          {availableDriversForReassign.length} nearby
        </AppText>
      </View>

      <ScrollView style={styles.driverList} nestedScrollEnabled showsVerticalScrollIndicator={false}>
        {availableDriversForReassign.map(driver => {
          const isSelected = selectedDriver === driver.id;
          return (
            <Pressable
              key={driver.id}
              style={[styles.driverOption, isSelected && styles.driverOptionSelected]}
              onPress={() => setSelectedDriver(driver.id)}>
              <DriverAvatar
                name={driver.name}
                avatar={driver.avatar}
                size={40}
                style={styles.optionAvatar}
                labelStyle={styles.optionAvatarLabel}
              />
              <View style={styles.optionInfo}>
                <AppText variant="bodyMedium" style={styles.optionName}>
                  {driver.name}
                </AppText>
                <View style={styles.distanceRow}>
                  <Icon name="clock-outline" size={13} color={colors.textMuted} />
                  <AppText variant="caption" color={colors.textMuted} style={styles.distanceText}>
                    {driver.distance}
                  </AppText>
                </View>
              </View>
              <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]} />
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.actions}>
        <AppButton
          label="Cancel"
          mode="contained"
          onPress={onDismiss}
          style={styles.cancelBtn}
          contentStyle={styles.actionBtnContent}
          labelStyle={styles.cancelLabel}
          buttonColor={colors.primaryLight}
          textColor={colors.primary}
        />
        <AppButton
          label="Reassign"
          gradient
          onPress={onDismiss}
          style={styles.reassignBtn}
          contentStyle={styles.actionBtnContent}
          labelStyle={styles.reassignLabel}
          gradientColors={[colors.primary, '#9B7BFF', colors.white]}
          gradientLocations={[0, 0.6, 1]}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    backgroundColor: colors.surface,
    marginTop: 'auto',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 28,
    maxHeight: '92%',
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    marginBottom: 6,
    fontFamily: fonts.bold,
    fontSize: 20,
  },
  subtitle: {
    marginBottom: 22,
    fontSize: 14,
    lineHeight: 20,
  },
  sectionLabel: {
    letterSpacing: 0.6,
    marginBottom: 10,
    fontFamily: fonts.semiBold,
    fontSize: 11,
  },
  sectionLabelInline: {
    letterSpacing: 0.6,
    fontFamily: fonts.semiBold,
    fontSize: 11,
  },
  currentDriverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    padding: 14,
    borderRadius: 16,
    marginBottom: 22,
    gap: 12,
  },
  avatar: {
    backgroundColor: colors.white,
  },
  avatarLabel: {
    color: colors.primary,
    fontSize: 14,
    fontFamily: fonts.semiBold,
  },
  currentDriverInfo: {
    flex: 1,
    gap: 4,
  },
  driverName: {
    fontFamily: fonts.bold,
    fontSize: 15,
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  warningText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
  },
  reasonField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 22,
  },
  reasonText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.text,
  },
  reasonList: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    borderRadius: 14,
    marginTop: -14,
    marginBottom: 22,
    overflow: 'hidden',
  },
  reasonItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  reasonItemText: {
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  driversHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  nearbyCount: {
    fontFamily: fonts.bold,
    fontSize: 12,
  },
  driverList: {
    maxHeight: 220,
    marginBottom: 24,
  },
  driverOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: colors.primarySoft,
    backgroundColor: colors.white,
    gap: 12,
  },
  driverOptionSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
    backgroundColor: colors.primaryLight,
  },
  optionAvatar: {
    backgroundColor: colors.white,
  },
  optionAvatarLabel: {
    color: colors.primary,
    fontSize: 13,
    fontFamily: fonts.semiBold,
  },
  optionInfo: {
    flex: 1,
    gap: 4,
  },
  optionName: {
    fontFamily: fonts.bold,
    fontSize: 14,
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  distanceText: {
    fontSize: 12,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelBtn: {
    flex: 0.75,
    borderRadius: 28,
  },
  reassignBtn: {
    flex: 1.35,
    borderRadius: 28,
    overflow: 'hidden',
  },
  actionBtnContent: {
    height: 52,
  },
  cancelLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
  },
  reassignLabel: {
    fontFamily: fonts.bold,
    fontSize: 15,
  },
});
