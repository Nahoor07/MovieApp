import React, {useCallback} from 'react';
import {Alert, FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {AppText, EmptyState, Loader, Screen} from '@shared/components';
import {formatLongDate} from '@shared/utils/date';
import {colors, spacing} from '@theme';
import {BookingCard} from '../components/BookingCard';
import {useBookings, useRemoveBooking} from '../hooks/useBookings';
import type {Booking} from '../types';

/** The "More" tab: every booking made on this device. */
export const MyBookingsScreen: React.FC = () => {
  const {data: bookings = [], isLoading, isRefetching, refetch} = useBookings();
  const remove = useRemoveBooking();

  // Storage can change while the tab is unmounted, so re-read on every focus.
  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const confirmCancel = useCallback(
    (booking: Booking) =>
      Alert.alert(
        'Cancel booking?',
        `${booking.movieTitle} · ${formatLongDate(booking.isoDate)} ${booking.time}`,
        [
          {text: 'Keep it', style: 'cancel'},
          {
            text: 'Cancel booking',
            style: 'destructive',
            onPress: () => remove.mutate(booking.id),
          },
        ],
      ),
    [remove],
  );

  const renderItem = useCallback(
    ({item}: {item: Booking}) => (
      <BookingCard booking={item} onCancel={confirmCancel} />
    ),
    [confirmCancel],
  );

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="screenTitle">More</AppText>
      </View>

      {isLoading ? (
        <Loader message="Loading your bookings" />
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={booking => booking.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
              tintColor={colors.primary}
            />
          }
          ListHeaderComponent={
            bookings.length > 0 ? (
              <AppText variant="title" style={styles.sectionTitle}>
                {`My Bookings (${bookings.length})`}
              </AppText>
            ) : null
          }
          ListEmptyComponent={
            <EmptyState
              icon="ticket-outline"
              title="No bookings yet"
              message="Pick a movie in Watch and reserve your seats — your tickets show up here."
            />
          }
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  list: {padding: spacing.xl, paddingBottom: spacing.xxl, flexGrow: 1},
  sectionTitle: {marginBottom: spacing.lg},
});
