import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppText, Button, PosterImage} from '@shared/components';
import {buildImageUrl} from '@shared/utils/image';
import {formatLongDate} from '@shared/utils/date';
import {colors, spacing} from '@theme';

type Props = {
  title: string;
  backdropPath?: string | null;
  releaseDate?: string;
  onBack: () => void;
  onGetTickets: () => void;
  onWatchTrailer: () => void;
  trailerLoading?: boolean;
  trailerDisabled?: boolean;
};

/** Full-bleed hero for the detail screen: artwork, title and the two CTAs. */
export const MovieHero: React.FC<Props> = ({
  title,
  backdropPath,
  releaseDate,
  onBack,
  onGetTickets,
  onWatchTrailer,
  trailerLoading = false,
  trailerDisabled = false,
}) => {
  const formattedDate = formatLongDate(releaseDate);
  // The hero runs edge-to-edge, so the back row needs the inset itself.
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, {paddingTop: insets.top}]}>
      <PosterImage
        uri={buildImageUrl(backdropPath, 'w780')}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.55)', 'rgba(0,0,0,0.15)', 'rgba(0,0,0,0.65)']}
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        hitSlop={12}
        onPress={onBack}
        style={styles.backRow}>
        <Icon name="chevron-back" size={26} color={colors.textInverse} />
        <AppText variant="title" color={colors.textInverse}>
          Watch
        </AppText>
      </Pressable>

      <View style={styles.body}>
        <AppText
          variant="caption"
          color={colors.textInverse}
          style={styles.releaseLabel}>
          In Theaters
        </AppText>
        <AppText variant="screenTitle" color={colors.textInverse} style={styles.title}>
          {title}
        </AppText>
        {formattedDate ? (
          <AppText
            variant="sectionTitle"
            color={colors.primary}
            style={styles.date}>
            {formattedDate}
          </AppText>
        ) : null}

        <Button
          label="Get Tickets"
          onPress={onGetTickets}
          style={styles.cta}
          testID="get-tickets-button"
        />
        <Button
          label="Watch Trailer"
          variant="outline"
          icon="play"
          onPress={onWatchTrailer}
          loading={trailerLoading}
          disabled={trailerDisabled}
          style={styles.cta}
          testID="watch-trailer-button"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {minHeight: 500, justifyContent: 'flex-start'},
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  body: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  releaseLabel: {textAlign: 'center', opacity: 0.9},
  title: {textAlign: 'center', marginTop: spacing.xs},
  date: {textAlign: 'center', marginTop: spacing.xs, marginBottom: spacing.xl},
  cta: {marginTop: spacing.md},
});
