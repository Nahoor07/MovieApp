import React from 'react';
import {StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import {MyBookingsScreen} from '@modules/booking/screens/MyBookingsScreen';
import {WatchScreen} from '@modules/movies/screens/WatchScreen';
import {PlaceholderScreen} from '@shared/components/PlaceholderScreen';
import {colors, fonts} from '@theme';
import type {TabParamList} from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, string> = {
  Dashboard: 'grid',
  Watch: 'play-circle',
  MediaLibrary: 'albums',
  More: 'list',
};

const LABELS: Record<keyof TabParamList, string> = {
  Dashboard: 'Dashboard',
  Watch: 'Watch',
  MediaLibrary: 'Media Library',
  More: 'More',
};

// Declared at module scope so the tabs are not remounted on every render.
const DashboardScreen = () => (
  <PlaceholderScreen
    title="Dashboard"
    icon="stats-chart"
    headline="Your cinema at a glance"
    description="The dashboard will bring together what you have booked and what is worth watching next."
    highlights={[
      {
        icon: 'ticket-outline',
        label: 'Upcoming screenings',
        description: 'Your next booking, with hall and seat numbers.',
      },
      {
        icon: 'trending-up-outline',
        label: 'Trending this week',
        description: 'The titles filling seats near you right now.',
      },
      {
        icon: 'pricetag-outline',
        label: 'Offers',
        description: 'Bonus points and discounts on selected showtimes.',
      },
    ]}
  />
);

const MediaLibraryScreen = () => (
  <PlaceholderScreen
    title="Media Library"
    icon="albums"
    headline="Everything you save, in one place"
    description="Build a watchlist as you browse, and keep the trailers you liked close at hand."
    highlights={[
      {
        icon: 'bookmark-outline',
        label: 'Watchlist',
        description: 'Save any movie from its detail screen.',
      },
      {
        icon: 'download-outline',
        label: 'Saved trailers',
        description: 'Rewatch trailers without hunting for them again.',
      },
      {
        icon: 'time-outline',
        label: 'Recently viewed',
        description: 'Pick up wherever you left off browsing.',
      },
    ]}
  />
);

export const TabNavigator: React.FC = () => (
  <Tab.Navigator
    initialRouteName="Watch"
    screenOptions={({route}) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.textInverse,
      tabBarInactiveTintColor: '#827D88',
      tabBarStyle: styles.tabBar,
      tabBarItemStyle: styles.item,
      tabBarLabelStyle: styles.label,
      tabBarLabel: LABELS[route.name],
      // eslint-disable-next-line react/no-unstable-nested-components -- required by the navigator API
      tabBarIcon: ({color}) => (
        <Icon name={ICONS[route.name]} color={color} size={22} />
      ),
    })}>
    <Tab.Screen name="Dashboard" component={DashboardScreen} />
    <Tab.Screen name="Watch" component={WatchScreen} />
    <Tab.Screen name="MediaLibrary" component={MediaLibraryScreen} />
    <Tab.Screen name="More" component={MyBookingsScreen} />
  </Tab.Navigator>
);

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.tabBar,
    borderTopWidth: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    // Height is left to the navigator so the home-indicator inset is respected.
    paddingTop: 12,
    paddingBottom: 8,
    elevation: 0,
  },
  item: {paddingTop: 4},
  label: {fontFamily: fonts.medium, fontSize: 10, marginTop: 4},
});
