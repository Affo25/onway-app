import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppText } from '../components';
import { colors } from '../theme';

export function OnMapScreen() {
  return (
    <View style={styles.container}>
      <Icon name="map-outline" size={64} color={colors.primaryLight} />
      <AppText variant="title" color={colors.textSecondary} style={styles.text}>
        On Map
      </AppText>
      <AppText variant="caption" color={colors.textMuted}>
        Live driver map view coming soon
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
