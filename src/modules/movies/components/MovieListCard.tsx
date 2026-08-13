import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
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
    accessibilityLabel={`${movie.title}. ${formatReleaseLine(movie.release_date)}`}
    onPress={() => onPress(movie)}
    style={({pressed}) => [styles.card, pressed && styles.pressed]}>
    <PosterImage
      uri={buildImageUrl(movie.backdrop_path ?? movie.poster_path, 'w780')}
      style={styles.image}
    />
    <LinearGradient
      colors={['transparent', 'rgba(0,0,0,0.75)']}
      style={styles.gradient}
      pointerEvents="none"
    />
    <View style={styles.content} pointerEvents="none">
      <AppText variant="cardTitle" color={colors.textInverse} numberOfLines={2}>
        {movie.title}
      </AppText>
      <AppText variant="caption" color={colors.textInverse} style={styles.date}>
        {formatReleaseLine(movie.release_date)}
      </AppText>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    height: 210,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
  },
  pressed: {opacity: 0.9},
  image: {...StyleSheet.absoluteFillObject},
  gradient: {position: 'absolute', left: 0, right: 0, bottom: 0, height: '60%'},
  content: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
  },
  date: {marginTop: spacing.xs, opacity: 0.85},
});
