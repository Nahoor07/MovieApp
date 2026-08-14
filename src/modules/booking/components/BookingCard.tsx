import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';
import {AppText} from '@shared/components';
import {formatLongDate} from '@shared/utils/date';
import {colors, radius, spacing} from '@theme';
import type {Booking} from '../types';

type Props = {
  booking: Booking;
  onCancel: (booking: Booking) => void;
};

const seatLabel = (seat: {row: number; column: number}) =>
  `${seat.column} / ${seat.row} row`;

/** One stored ticket in the My Bookings list. */
export const BookingCard: React.FC<Props> = ({booking, onCancel}) => (
  <View style={styles.card}>
    <View style={styles.titleRow}>
      <View style={styles.titleBlock}>
        <AppText variant="cardTitle" numberOfLines={2}>
          {booking.movieTitle}
        </AppText>
        <AppText variant="caption" style={styles.showLine}>
          {`${formatLongDate(booking.isoDate)}   |   ${booking.time} ${booking.hall}`}
        </AppText>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Cancel booking for ${booking.movieTitle}`}
        hitSlop={8}
        onPress={() => onCancel(booking)}>
        <Icon name="trash-outline" size={20} color={colors.textMuted} />
      </Pressable>
    </View>

    <View style={styles.seatRow}>
      {booking.seats.map(seat => (
        <View key={seat.id} style={styles.seatTag}>
          <AppText variant="label">{seatLabel(seat)}</AppText>
        </View>
      ))}
    </View>

    <View style={styles.metaRow}>
      <View>
        <AppText variant="caption">{booking.reference}</AppText>
        <AppText variant="caption" style={styles.bookedAt}>
          {`Booked ${moment(booking.createdAt).fromNow()}`}
        </AppText>
      </View>
      <AppText variant="rowTitle">{`$ ${booking.total}`}</AppText>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.headerBackground,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  titleRow: {flexDirection: 'row', alignItems: 'flex-start'},
  titleBlock: {flex: 1, marginRight: spacing.md},
  showLine: {marginTop: spacing.xs, color: colors.primary},
  seatRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md},
  seatTag: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  bookedAt: {marginTop: 2},
});
