import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppButton, AppText, ScreenHeader } from '../../components';
import { issueItems } from '../../data/mockTeamOps';
import { TeamStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { fonts } from '../../theme/fonts';

function getPriorityStyle(priority: 'high' | 'restaurant_delay') {
  if (priority === 'high') {
    return {
      badgeBg: colors.errorLight,
      badgeColor: colors.error,
    };
  }
  return {
    badgeBg: colors.primaryLight,
    badgeColor: colors.primary,
  };
}

export function IssueCenterScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<TeamStackParamList>>();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <ScreenHeader
        title="Issue Center"
        subtitle="Manage active driver and order issues"
        onBack={() => navigation.goBack()}
      />

      {issueItems.map(issue => {
        const priorityStyle = getPriorityStyle(issue.priority);
        return (
          <View key={issue.id} style={styles.issueCard}>
            <View style={styles.issueHeader}>
              <View
                style={[styles.priorityBadge, { backgroundColor: priorityStyle.badgeBg }]}>
                <AppText variant="label" color={priorityStyle.badgeColor}>
                  {issue.priorityLabel}
                </AppText>
              </View>
              <AppText variant="caption" color={colors.textMuted}>
                {issue.timeAgo}
              </AppText>
            </View>

            <AppText variant="title" style={styles.issueTitle}>
              {issue.title}
            </AppText>
            <AppText variant="body" color={colors.textSecondary} style={styles.issueSubtitle}>
              {issue.subtitle}
            </AppText>

            <View
              style={[
                styles.actionRow,
                issue.showReassign ? styles.actionRowWide : styles.actionRowCompact,
              ]}>
              <AppButton
                label="Contact Driver"
                mode="outlined"
                style={issue.showReassign ? styles.flexBtn : styles.compactBtn}
                contentStyle={
                  issue.showReassign
                    ? styles.btnContent
                    : [styles.compactBtnContent, styles.compactBtnContentCentered]
                }
                labelStyle={issue.showReassign ? styles.btnLabel : styles.compactBtnLabel}
                buttonColor={colors.surface}
                textColor={colors.text}
              />
              {issue.showReassign ? (
                <AppButton
                  label="Reassign"
                  gradient
                  style={styles.reassignBtn}
                  contentStyle={styles.btnContent}
                  labelStyle={styles.btnLabel}
                  onPress={() => navigation.navigate('AssignOrder')}
                />
              ) : (
                <AppButton
                  label="Mark Resolved"
                  mode="contained"
                  buttonColor={colors.success}
                  textColor={colors.white}
                  style={styles.compactBtn}
                  contentStyle={[styles.compactBtnContent, styles.compactBtnContentCentered]}
                  labelStyle={styles.compactBtnLabel}
                />
              )}
            </View>

            {issue.showReassign ? (
              <AppButton
                label="Mark Resolved"
                mode="contained"
                buttonColor={colors.success}
                textColor={colors.white}
                fullWidth
                style={styles.resolveBtn}
                contentStyle={[styles.btnContent, styles.btnContentCentered]}
                labelStyle={styles.btnLabel}
              />
            ) : null}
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
  issueCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  issueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  issueTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
  issueSubtitle: {
    marginBottom: 16,
    fontSize: 14,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionRowWide: {
    gap: 10,
  },
  actionRowCompact: {
    justifyContent: 'center',
    gap: 8,
  },
  flexBtn: {
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
  },
  reassignBtn: {
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
  },
  compactBtn: {
    borderRadius: 28,
    overflow: 'hidden',
    maxWidth: 170,
  },
  resolveBtn: {
    borderRadius: 28,
    marginTop: 10,
    overflow: 'hidden',
  },
  btnContent: {
    height: 42,
  },
  compactBtnContent: {
    height: 38,
    paddingHorizontal: 10,
  },
  compactBtnContentCentered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnContentCentered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnLabel: {
    marginVertical: 0,
    textAlign: 'center',
  },
  compactBtnLabel: {
    marginVertical: 0,
    textAlign: 'center',
    fontSize: 11,
    lineHeight: 14,
    fontFamily: fonts.semiBold,
  },
});
