import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {colors, fonts, radius, spacing} from '@theme';
import {HallPreview} from './HallPreview';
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
    <View style={styles.headingRow}>
      <AppText variant="rowTitle">{showtime.time}</AppText>
      <AppText variant="caption" style={styles.hall}>
        {showtime.hall}
      </AppText>
    </View>

    <View style={[styles.preview, selected && styles.previewSelected]}>
      <HallPreview />
    </View>

    <AppText variant="caption" style={styles.price}>
      From <AppText style={styles.strong}>{`${showtime.priceFrom}$`}</AppText> or{' '}
      <AppText style={styles.strong}>{`${showtime.bonus} bonus`}</AppText>
    </AppText>
  </Pressable>
);

const styles = StyleSheet.create({
  wrapper: {marginRight: spacing.lg, width: 250},
  headingRow: {flexDirection: 'row', alignItems: 'baseline'},
  hall: {marginLeft: spacing.sm},
  preview: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.headerBackground,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  previewSelected: {borderColor: colors.primary},
  price: {marginTop: spacing.md},
  strong: {fontFamily: fonts.semiBold, color: colors.textPrimary, fontSize: 12},
});
