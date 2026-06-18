import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActiveDeliveriesScreen } from '../screens/team/ActiveDeliveriesScreen';
import { AssignOrderScreen } from '../screens/team/AssignOrderScreen';
import { DriverShiftsScreen } from '../screens/team/DriverShiftsScreen';
import { IssueCenterScreen } from '../screens/team/IssueCenterScreen';
import { TeamOverviewScreen } from '../screens/team/TeamOverviewScreen';
import { TeamPerformanceScreen } from '../screens/team/TeamPerformanceScreen';
import { TeamStackParamList } from './types';

const Stack = createNativeStackNavigator<TeamStackParamList>();

type TeamStackNavigatorProps = {
  initialRouteName?: keyof TeamStackParamList;
};

export function TeamStackNavigator({
  initialRouteName = 'TeamPerformance',
}: TeamStackNavigatorProps) {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={initialRouteName}>
      <Stack.Screen name="TeamOverview" component={TeamOverviewScreen} />
      <Stack.Screen name="TeamPerformance" component={TeamPerformanceScreen} />
      <Stack.Screen name="AssignOrder" component={AssignOrderScreen} />
      <Stack.Screen name="ActiveDeliveries" component={ActiveDeliveriesScreen} />
      <Stack.Screen name="IssueCenter" component={IssueCenterScreen} />
      <Stack.Screen name="DriverShifts" component={DriverShiftsScreen} />
    </Stack.Navigator>
  );
}
