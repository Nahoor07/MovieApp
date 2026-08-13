import React from 'react';
import {Pressable, ScrollView, StyleSheet} from 'react-native';
import {AppText} from '@shared/components';
import {colors, radius, spacing} from '@theme';
import type {ShowDate} from '../types';

type Props = {
  dates: ShowDate[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export const DateStrip: React.FC<Props> = ({dates, selectedId, onSelect}) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.container}>
    {dates.map(date => {
      const selected = date.id === selectedId;
      return (
        <Pressable
          key={date.id}
          accessibilityRole="button"
          accessibilityState={{selected}}
          onPress={() => onSelect(date.id)}
          style={[styles.chip, selected ? styles.selected : styles.unselected]}>
          <AppText
            variant="label"
            color={selected ? colors.textInverse : colors.textPrimary}>
            {date.label}
          </AppText>
        </Pressable>
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {paddingHorizontal: spacing.xl, paddingVertical: spacing.md},
  chip: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    marginRight: spacing.md,
  },
  unselected: {backgroundColor: colors.surface},
  selected: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.45,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4},
    elevation: 4,
  },
});
