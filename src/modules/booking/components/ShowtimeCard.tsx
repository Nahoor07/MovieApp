import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {colors, radius, spacing} from '@theme';
import type {Showtime} from '../types';

type Props = {
  showtime: Showtime;
  selected: boolean;
  onPress: (id: string) => void;
};

export const ShowtimeCard: React.FC<Props> = ({showtime, selected, onPress}) => (
  <Pressable
    accessibilityRole="button"
    accessibilityState={{selected}}
    accessibilityLabel={`${showtime.time} at ${showtime.hall}`}
    onPress={() => onPress(showtime.id)}
    style={styles.wrapper}>
    <View style={styles.row}>
      <AppText variant="sectionTitle">{showtime.time}</AppText>
      <AppText variant="caption" style={styles.hall}>
        {showtime.hall}
      </AppText>
    </View>

    <View style={[styles.preview, selected && styles.previewSelected]} />

    <AppText variant="caption" style={styles.price}>
      {`From ${showtime.priceFrom}$ or ${showtime.bonus} bonus`}
    </AppText>
  </Pressable>
);

const styles = StyleSheet.create({
  wrapper: {marginRight: spacing.lg, width: 240},
  row: {flexDirection: 'row', alignItems: 'baseline'},
  hall: {marginLeft: spacing.sm},
  preview: {
    height: 110,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginTop: spacing.sm,
  },
  previewSelected: {borderColor: colors.primary, borderWidth: 2},
  price: {marginTop: spacing.sm},
});
