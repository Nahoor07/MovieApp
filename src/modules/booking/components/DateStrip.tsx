import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {Chip} from '@shared/components';
import {colors, spacing} from '@theme';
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
        <Chip
          key={date.id}
          label={date.label}
          selected={selected}
          onPress={() => onSelect(date.id)}
          backgroundColor={selected ? colors.primary : colors.surface}
          textColor={selected ? colors.textInverse : colors.textPrimary}
          style={styles.chip}
        />
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {paddingHorizontal: spacing.xl, paddingVertical: spacing.md},
  chip: {marginRight: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm},
});
