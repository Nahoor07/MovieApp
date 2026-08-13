import React from 'react';
import {StyleSheet, View} from 'react-native';
import {colors} from '@theme';

const ROWS = 8;
const COLUMNS = 26;
const DOT = 3;

/** Deterministic dot colour, mirroring the hall's mix of seat states. */
const dotColor = (row: number, column: number): string => {
  const hash = (row * 8161 + column * 5779) % 100;
  if (row === ROWS - 1 && hash > 30) {
    return colors.seat.vip;
  }
  if (hash < 34) {
    return colors.seat.unavailable;
  }
  if (hash > 92) {
    return colors.genres[0];
  }
  return colors.seat.regular;
};

/** Tiny non-interactive hall map shown inside a showtime card. */
export const HallPreview: React.FC = () => (
  <View style={styles.container} pointerEvents="none">
    <View style={styles.curve} />
    {Array.from({length: ROWS}, (_row, row) => (
      <View key={row} style={styles.row}>
        {Array.from({length: COLUMNS}, (_col, column) => (
          <View
            key={column}
            style={[
              styles.dot,
              // Aisle gaps keep the preview readable at this scale.
              (column === 5 || column === 20) && styles.gap,
              {backgroundColor: dotColor(row, column)},
            ]}
          />
        ))}
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {alignItems: 'center', paddingVertical: 12},
  curve: {
    width: '70%',
    height: 10,
    borderTopWidth: 1,
    borderColor: colors.primary,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    marginBottom: 6,
    opacity: 0.7,
  },
  row: {flexDirection: 'row', marginBottom: 2},
  dot: {width: DOT, height: DOT, borderRadius: 1, marginRight: 2},
  gap: {marginLeft: 6},
});
