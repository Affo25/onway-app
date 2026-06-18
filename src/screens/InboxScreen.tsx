import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppText } from '../components';
import { colors } from '../theme';

export function InboxScreen() {
  return (
    <View style={styles.container}>
      <Icon name="inbox-outline" size={64} color={colors.primaryLight} />
      <AppText variant="title" color={colors.textSecondary} style={styles.text}>
        Inbox
      </AppText>
      <AppText variant="caption" color={colors.textMuted}>
        No new messages
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  text: {
    marginTop: 8,
  },
});
