import React from 'react';
import {StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import {WatchScreen} from '@modules/movies/screens/WatchScreen';
import {PlaceholderScreen} from '@shared/components/PlaceholderScreen';
import {colors} from '@theme';
import type {TabParamList} from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, string> = {
  Dashboard: 'grid-outline',
  Watch: 'play-circle-outline',
  MediaLibrary: 'albums-outline',
  More: 'ellipsis-horizontal',
};

const LABELS: Record<keyof TabParamList, string> = {
  Dashboard: 'Dashboard',
  Watch: 'Watch',
  MediaLibrary: 'Media Library',
  More: 'More',
};

// Declared at module scope so the tabs are not remounted on every render.
const DashboardScreen = () => <PlaceholderScreen title="Dashboard" />;
const MediaLibraryScreen = () => <PlaceholderScreen title="Media Library" />;
const MoreScreen = () => <PlaceholderScreen title="More" />;

export const TabNavigator: React.FC = () => (
  <Tab.Navigator
    initialRouteName="Watch"
    screenOptions={({route}) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.textInverse,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarStyle: styles.tabBar,
      tabBarLabelStyle: styles.label,
      tabBarLabel: LABELS[route.name],
      // eslint-disable-next-line react/no-unstable-nested-components -- required by the navigator API
      tabBarIcon: ({color, size}) => (
        <Icon name={ICONS[route.name]} color={color} size={size} />
      ),
    })}>
    <Tab.Screen name="Dashboard" component={DashboardScreen} />
    <Tab.Screen name="Watch" component={WatchScreen} />
    <Tab.Screen name="MediaLibrary" component={MediaLibraryScreen} />
    <Tab.Screen name="More" component={MoreScreen} />
  </Tab.Navigator>
);

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.textPrimary,
    borderTopWidth: 0,
    height: 74,
    paddingTop: 8,
    paddingBottom: 12,
  },
  label: {fontSize: 10, fontWeight: '500'},
});
