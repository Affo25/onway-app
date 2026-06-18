import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OnMapScreen } from '../screens/OnMapScreen';
import { colors } from '../theme';
import { fonts } from '../theme/fonts';
import { MainTabParamList } from './types';
import { TeamStackNavigator } from './TeamStackNavigator';

const Tab = createBottomTabNavigator<MainTabParamList>();

function TabScreenWrapper({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {children}
    </SafeAreaView>
  );
}

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tab.Screen
        name="OnMap"
        options={{
          tabBarLabel: 'On Map',
          tabBarIcon: ({ color, size }) => (
            <Icon name="map-outline" size={size} color={color} />
          ),
        }}>
        {() => (
          <TabScreenWrapper>
            <OnMapScreen />
          </TabScreenWrapper>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Team"
        options={{
          tabBarLabel: 'Team',
          tabBarIcon: ({ color, size }) => (
            <Icon name="account-group-outline" size={size} color={color} />
          ),
        }}>
        {() => (
          <TabScreenWrapper>
            <TeamStackNavigator />
          </TabScreenWrapper>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Inbox"
        options={{
          tabBarLabel: 'Inbox',
          tabBarIcon: ({ color, size }) => (
            <Icon name="inbox-outline" size={size} color={color} />
          ),
        }}>
        {() => (
          <TabScreenWrapper>
            <TeamStackNavigator initialRouteName="TeamOverview" />
          </TabScreenWrapper>
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 70,
    paddingBottom: 10,
    paddingTop: 6,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontFamily: fonts.semiBold,
    marginTop: 2,
  },
});
