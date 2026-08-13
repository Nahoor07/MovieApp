import React from 'react';
import {Pressable, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {AppText, PosterImage} from '@shared/components';
import {buildImageUrl} from '@shared/utils/image';
import {formatReleaseLine} from '@shared/utils/date';
import {colors, radius, spacing} from '@theme';
import type {MovieSummary} from '../types';

type Props = {
  movie: MovieSummary;
  onPress: (movie: MovieSummary) => void;
};

/** Large artwork card used by the Watch list. */
export const MovieListCard: React.FC<Props> = ({movie, onPress}) => (
  <Pressable
    accessibilityRole="button"
    // The date is not shown on the card, so it goes to the a11y label instead.
    accessibilityLabel={`${movie.title}. ${formatReleaseLine(movie.release_date)}`}
    onPress={() => onPress(movie)}
    style={({pressed}) => [styles.card, pressed && styles.pressed]}>
    <PosterImage
      uri={buildImageUrl(movie.backdrop_path ?? movie.poster_path, 'w780')}
      style={styles.image}
    />
    <LinearGradient
      colors={['transparent', 'rgba(0,0,0,0.55)']}
      style={styles.gradient}
      pointerEvents="none"
    />
    <AppText
      variant="cardTitle"
      color={colors.textInverse}
      numberOfLines={2}
      style={styles.title}>
      {movie.title}
    </AppText>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    height: 180,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
  },
  pressed: {opacity: 0.9},
  image: {...StyleSheet.absoluteFillObject},
  gradient: {position: 'absolute', left: 0, right: 0, bottom: 0, height: '55%'},
  title: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
  },
});
