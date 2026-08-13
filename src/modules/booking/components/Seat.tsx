import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {colors} from '@theme';
import type {SeatStatus} from '../types';

export const seatColor = (status: SeatStatus, selected: boolean): string => {
  if (selected) {
    return colors.seat.selected;
  }
  switch (status) {
    case 'unavailable':
      return colors.seat.unavailable;
    case 'vip':
      return colors.seat.vip;
    default:
      return colors.seat.regular;
  }
};

type Props = {
  status: SeatStatus;
  selected: boolean;
  size: number;
  onPress?: () => void;
  label?: string;
};

/**
 * A single seat. The design draws a rounded cushion with a thin base bar, so
 * it is two stacked views rather than a plain square.
 */
export const SeatView: React.FC<Props> = ({
  status,
  selected,
  size,
  onPress,
  label,
}) => {
  const color = seatColor(status, selected);
  const disabled = status === 'unavailable' || !onPress;

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? {selected, disabled} : undefined}
      accessibilityLabel={label}
      style={[styles.wrapper, {width: size, height: size}]}>
      <View
        style={[
          styles.cushion,
          {backgroundColor: color, height: size * 0.72, borderRadius: size * 0.22},
        ]}
      />
      <View
        style={[
          styles.base,
          {backgroundColor: color, height: size * 0.16, borderRadius: size * 0.08},
        ]}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapper: {justifyContent: 'space-between'},
  cushion: {width: '100%'},
  base: {width: '78%', alignSelf: 'center'},
});
