import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {colors, spacing} from '@theme';
import {REGULAR_PRICE, VIP_PRICE} from '../data/seatLayout';
import {SeatView} from './Seat';
import type {SeatStatus} from '../types';

const ITEMS: {status: SeatStatus; selected: boolean; label: string}[] = [
  {status: 'regular', selected: true, label: 'Selected'},
  {status: 'unavailable', selected: false, label: 'Not available'},
  {status: 'vip', selected: false, label: `VIP (${VIP_PRICE}$)`},
  {status: 'regular', selected: false, label: `Regular (${REGULAR_PRICE} $)`},
];

export const SeatLegend: React.FC = () => (
  <View style={styles.container}>
    {ITEMS.map(item => (
      <View key={item.label} style={styles.item}>
        <SeatView status={item.status} selected={item.selected} size={20} />
        <AppText variant="caption" style={styles.label}>
          {item.label}
        </AppText>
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
    backgroundColor: colors.headerBackground,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: spacing.lg,
  },
  label: {marginLeft: spacing.md},
});
