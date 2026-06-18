import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Chip, Searchbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppIconButton, DriverListCard, ScreenHeader } from '../../components';
import { teamDrivers } from '../../data/mockDrivers';
import { RootStackParamList, TeamStackParamList } from '../../navigation/types';
import { colors } from '../../theme';

type FilterStatus = 'all' | 'available' | 'busy' | 'offline';

const filters: { key: FilterStatus; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'available', label: 'Available' },
  { key: 'busy', label: 'Busy' },
  { key: 'offline', label: 'Offline' },
];

export function TeamOverviewScreen() {
  const navigation = useNavigation<
    CompositeNavigationProp<
      NativeStackNavigationProp<TeamStackParamList>,
      NativeStackNavigationProp<RootStackParamList>
    >
  >();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('all');

  const filteredDrivers = teamDrivers.filter(driver => {
    const matchesSearch = driver.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      filter === 'all' ||
      driver.status === filter ||
      (filter === 'busy' && driver.status === 'on_delivery');
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <ScreenHeader
          title="Team Overview"
          subtitle="Manage and monitor your drivers in real-time."
          rightAction={
            <AppIconButton
              icon="chart-line"
              iconColor={colors.primary}
              onPress={() => navigation.navigate('TeamPerformance')}
            />
          }
        />

        <Searchbar
          placeholder="Search drivers..."
          value={search}
          onChangeText={setSearch}
          style={styles.search}
          inputStyle={styles.searchInput}
          iconColor={colors.textMuted}
          elevation={0}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}>
          {filters.map(item => (
            <Chip
              key={item.key}
              selected={filter === item.key}
              onPress={() => setFilter(item.key)}
              style={[styles.chip, filter === item.key && styles.chipSelected]}
              textStyle={[
                styles.chipText,
                filter === item.key && styles.chipTextSelected,
              ]}
              showSelectedOverlay={false}
              showSelectedCheck={false}>
              {item.label}
            </Chip>
          ))}
        </ScrollView>

        {filteredDrivers.map(driver => (
          <DriverListCard
            key={driver.id}
            driver={driver}
            onPress={() =>
              navigation.navigate('DriverProfile', { driverId: driver.id })
            }
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 24,
  },
  search: {
    borderRadius: 14,
    backgroundColor: colors.surface,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
    height: 48,
  },
  searchInput: {
    fontSize: 14,
    minHeight: 0,
  },
  chips: {
    gap: 8,
    marginBottom: 18,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: colors.chipInactive,
    borderRadius: 20,
    height: 34,
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  chipText: {
    color: colors.black,
    fontSize: 13,
  },
  chipTextSelected: {
    color: colors.white,
    fontWeight: '600',
  },
});
