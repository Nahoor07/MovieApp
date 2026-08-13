import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppText, Chip} from '@shared/components';
import {colors, spacing} from '@theme';
import type {Genre} from '../types';

type Props = {genres: Genre[]};

export const GenreList: React.FC<Props> = ({genres}) => {
  if (genres.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <AppText variant="sectionTitle">Genres</AppText>
      <View style={styles.row}>
        {genres.map((genre, index) => (
          <Chip
            key={genre.id}
            label={genre.name}
            backgroundColor={colors.genres[index % colors.genres.length]}
            style={styles.chip}
          />
        ))}
      </View>
      <View style={styles.divider} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {paddingHorizontal: spacing.xl, paddingTop: spacing.xl},
  row: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.lg},
  chip: {marginRight: spacing.sm, marginBottom: spacing.sm},
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginTop: spacing.lg,
  },
});
