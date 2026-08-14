import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MovieDetailScreen} from '@modules/movies/screens/MovieDetailScreen';
import {SearchScreen} from '@modules/movies/screens/SearchScreen';
import {BookingConfirmationScreen} from '@modules/booking/screens/BookingConfirmationScreen';
import {SeatMappingScreen} from '@modules/booking/screens/SeatMappingScreen';
import {ShowtimeScreen} from '@modules/booking/screens/ShowtimeScreen';
import {TrailerScreen} from '@modules/trailer/screens/TrailerScreen';
import {TabNavigator} from './TabNavigator';
import type {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="MovieDetail" component={MovieDetailScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Showtime" component={ShowtimeScreen} />
      <Stack.Screen name="SeatMapping" component={SeatMappingScreen} />
      <Stack.Screen
        name="BookingConfirmation"
        component={BookingConfirmationScreen}
        // Fades in so the success badge, not a slide, is what the eye catches.
        options={{animation: 'fade'}}
      />
      <Stack.Screen
        name="Trailer"
        component={TrailerScreen}
        options={{
          presentation: 'fullScreenModal',
          animation: 'fade',
          orientation: 'all',
        }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);
