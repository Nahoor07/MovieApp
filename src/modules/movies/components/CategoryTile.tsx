import React from 'react';
import {Pressable, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {AppText, PosterImage} from '@shared/components';
import {buildImageUrl} from '@shared/utils/image';
import {colors, radius, spacing} from '@theme';
import type {GenreTile} from '../hooks/useGenreShowcase';

type Props = {
  tile: GenreTile;
  onPress: (tile: GenreTile) => void;
};

/** Artwork tile used by the search landing grid. */
export const CategoryTile: React.FC<Props> = ({tile, onPress}) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={tile.name}
    onPress={() => onPress(tile)}
    style={({pressed}) => [styles.tile, pressed && styles.pressed]}>
    <PosterImage
      uri={buildImageUrl(tile.backdropPath, 'w500')}
      style={StyleSheet.absoluteFillObject}
    />
    <LinearGradient
      colors={['transparent', 'rgba(0,0,0,0.6)']}
      style={styles.gradient}
      pointerEvents="none"
    />
    <AppText
      variant="rowTitle"
      color={colors.textInverse}
      numberOfLines={1}
      style={styles.label}>
      {tile.name}
    </AppText>
  </Pressable>
);

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    height: 100,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  pressed: {opacity: 0.85},
  gradient: {position: 'absolute', left: 0, right: 0, bottom: 0, height: '70%'},
  label: {position: 'absolute', left: spacing.md, bottom: spacing.md, right: spacing.sm},
});
