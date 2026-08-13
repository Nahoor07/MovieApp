import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {colors, radius, spacing} from '@theme';
import {REGULAR_PRICE, VIP_PRICE} from '../data/seatLayout';

const ITEMS = [
  {color: colors.seat.selected, label: 'Selected'},
  {color: colors.seat.unavailable, label: 'Not available'},
  {color: colors.seat.vip, label: `VIP (${VIP_PRICE}$)`},
  {color: colors.seat.regular, label: `Regular (${REGULAR_PRICE}$)`},
];

export const SeatLegend: React.FC = () => (
  <View style={styles.container}>
    {ITEMS.map(item => (
      <View key={item.label} style={styles.item}>
        <View style={[styles.swatch, {backgroundColor: item.color}]} />
        <AppText variant="caption">{item.label}</AppText>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: spacing.md,
  },
  swatch: {
    width: 14,
    height: 14,
    borderRadius: radius.sm,
    marginRight: spacing.sm,
  },
});
