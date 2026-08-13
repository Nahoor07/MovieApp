import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {colors, radius, spacing} from '@theme';
import {SEAT_COLUMNS} from '../data/seatLayout';
import type {Seat} from '../types';

type Props = {
  seats: Seat[];
  selectedIds: Set<string>;
  onToggle: (seat: Seat) => void;
  seatSize: number;
};

const colorFor = (seat: Seat, selected: boolean) => {
  if (selected) {
    return colors.seat.selected;
  }
  if (seat.status === 'unavailable') {
    return colors.seat.unavailable;
  }
  return seat.status === 'vip' ? colors.seat.vip : colors.seat.regular;
};

/** Static hall map. Selection is local UI state — nothing is booked. */
export const SeatGrid: React.FC<Props> = ({
  seats,
  selectedIds,
  onToggle,
  seatSize,
}) => {
  const rows = Math.ceil(seats.length / SEAT_COLUMNS);

  return (
    <View style={styles.container}>
      {Array.from({length: rows}, (_, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          <AppText variant="caption" style={[styles.rowLabel, {width: seatSize}]}>
            {rowIndex + 1}
          </AppText>
          {seats
            .slice(rowIndex * SEAT_COLUMNS, (rowIndex + 1) * SEAT_COLUMNS)
            .map(seat => {
              const selected = selectedIds.has(seat.id);
              const disabled = seat.status === 'unavailable';

              return (
                <Pressable
                  key={seat.id}
                  disabled={disabled}
                  accessibilityRole="button"
                  accessibilityState={{selected, disabled}}
                  accessibilityLabel={`Row ${seat.row} seat ${seat.column}`}
                  onPress={() => onToggle(seat)}
                  style={[
                    styles.seat,
                    {
                      width: seatSize,
                      height: seatSize,
                      backgroundColor: colorFor(seat, selected),
                    },
                  ]}
                />
              );
            })}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {paddingHorizontal: spacing.lg, alignItems: 'center'},
  row: {flexDirection: 'row', alignItems: 'center', marginBottom: 6},
  rowLabel: {textAlign: 'center'},
  seat: {borderRadius: radius.sm, marginHorizontal: 3},
});
