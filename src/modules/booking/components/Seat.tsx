import React, {useEffect, useRef} from 'react';
import {Animated, Pressable, StyleSheet, View} from 'react-native';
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
  const pop = useRef(new Animated.Value(1)).current;
  const mounted = useRef(false);

  // Picking a seat pops it, so the tap reads as "taken" before checkout.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (!selected) {
      return;
    }
    Animated.sequence([
      Animated.timing(pop, {
        toValue: 1.4,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.spring(pop, {
        toValue: 1,
        friction: 4,
        tension: 140,
        useNativeDriver: true,
      }),
    ]).start();
  }, [selected, pop]);

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? {selected, disabled} : undefined}
      accessibilityLabel={label}
      style={{width: size, height: size}}>
      <Animated.View style={[styles.wrapper, {transform: [{scale: pop}]}]}>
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
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapper: {flex: 1, justifyContent: 'space-between'},
  cushion: {width: '100%'},
  base: {width: '78%', alignSelf: 'center'},
});
