import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {spacing} from '@theme';
import {SEAT_GROUPS, SEATS_PER_ROW} from '../data/seatLayout';
import {SeatView} from './Seat';
import type {Seat} from '../types';

type Props = {
  seats: Seat[];
  selectedIds: Set<string>;
  onToggle: (seat: Seat) => void;
  seatSize: number;
};

/** Splits a row into the design's three blocks separated by aisles. */
const toGroups = (rowSeats: Seat[]): Seat[][] => {
  const groups: Seat[][] = [];
  let cursor = 0;
  SEAT_GROUPS.forEach(size => {
    groups.push(rowSeats.slice(cursor, cursor + size));
    cursor += size;
  });
  return groups;
};

/** Static hall map. Selection is local UI state — nothing is booked. */
export const SeatGrid: React.FC<Props> = ({
  seats,
  selectedIds,
  onToggle,
  seatSize,
}) => {
  const rows = Math.ceil(seats.length / SEATS_PER_ROW);
  const gap = Math.max(2, seatSize * 0.22);

  return (
    <View>
      {Array.from({length: rows}, (_, rowIndex) => {
        const rowSeats = seats.slice(
          rowIndex * SEATS_PER_ROW,
          (rowIndex + 1) * SEATS_PER_ROW,
        );

        return (
          <View key={rowIndex} style={[styles.row, {marginBottom: gap}]}>
            <AppText variant="caption" style={styles.rowLabel}>
              {rowIndex + 1}
            </AppText>

            {toGroups(rowSeats).map((group, groupIndex) => (
              <View
                key={groupIndex}
                style={[styles.group, {marginRight: seatSize}]}>
                {group.map(seat => (
                  <View key={seat.id} style={{marginRight: gap}}>
                    <SeatView
                      status={seat.status}
                      selected={selectedIds.has(seat.id)}
                      size={seatSize}
                      onPress={() => onToggle(seat)}
                      label={`Row ${seat.row} seat ${seat.column}`}
                    />
                  </View>
                ))}
              </View>
            ))}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {flexDirection: 'row', alignItems: 'center'},
  rowLabel: {width: 18, textAlign: 'center', marginRight: spacing.xs},
  group: {flexDirection: 'row'},
});
