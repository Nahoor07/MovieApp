import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AppText, PosterImage} from '@shared/components';
import {buildImageUrl} from '@shared/utils/image';
import {colors, radius, spacing} from '@theme';
import type {MovieSummary} from '../types';

type Props = {
  movie: MovieSummary;
  genreLabel?: string;
  onPress: (movie: MovieSummary) => void;
};

/** Compact horizontal row used for search results. */
export const SearchResultRow: React.FC<Props> = ({
  movie,
  genreLabel,
  onPress,
}) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={movie.title}
    onPress={() => onPress(movie)}
    style={({pressed}) => [styles.row, pressed && styles.pressed]}>
    <PosterImage
      uri={buildImageUrl(movie.poster_path ?? movie.backdrop_path, 'w185')}
      style={styles.thumb}
    />
    <View style={styles.info}>
      <AppText variant="sectionTitle" numberOfLines={2}>
        {movie.title}
      </AppText>
      {genreLabel ? (
        <AppText variant="caption" style={styles.genre}>
          {genreLabel}
        </AppText>
      ) : null}
    </View>
    <Icon name="ellipsis-horizontal" size={20} color={colors.primary} />
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  pressed: {opacity: 0.7},
  thumb: {
    width: 130,
    height: 100,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  info: {flex: 1, marginHorizontal: spacing.lg},
  genre: {marginTop: spacing.xs},
});
