import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppText, Button, PosterImage} from '@shared/components';
import {buildImageUrl} from '@shared/utils/image';
import {formatReleaseLine} from '@shared/utils/date';
import {colors, spacing} from '@theme';

type Props = {
  title: string;
  backdropPath?: string | null;
  logoPath?: string | null;
  releaseDate?: string;
  onBack: () => void;
  onGetTickets: () => void;
  onWatchTrailer: () => void;
  trailerLoading?: boolean;
  trailerDisabled?: boolean;
};

/** Full-bleed hero for the detail screen: artwork, logo/title and the two CTAs. */
export const MovieHero: React.FC<Props> = ({
  title,
  backdropPath,
  logoPath,
  releaseDate,
  onBack,
  onGetTickets,
  onWatchTrailer,
  trailerLoading = false,
  trailerDisabled = false,
}) => {
  // The hero runs edge-to-edge, so the back row needs the inset itself.
  const insets = useSafeAreaInsets();
  const logoUri = buildImageUrl(logoPath, 'w500');

  return (
    <View style={[styles.container, {paddingTop: insets.top}]}>
      <PosterImage
        uri={buildImageUrl(backdropPath, 'w780')}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.45)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.55)']}
        style={StyleSheet.absoluteFillObject}
        pointerEvents="none"
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        hitSlop={12}
        onPress={onBack}
        style={styles.backRow}>
        <Icon name="chevron-back" size={28} color={colors.textInverse} />
        <AppText variant="title" color={colors.textInverse}>
          Watch
        </AppText>
      </Pressable>

      <View style={styles.body}>
        {/* The design shows the movie's logo artwork; text is the fallback. */}
        {logoUri ? (
          <Image
            source={{uri: logoUri}}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel={title}
          />
        ) : (
          <AppText
            variant="screenTitle"
            color={colors.textInverse}
            style={styles.titleFallback}>
            {title}
          </AppText>
        )}

        <AppText variant="title" color={colors.textInverse} style={styles.date}>
          {formatReleaseLine(releaseDate)}
        </AppText>

        <Button
          label="Get Tickets"
          onPress={onGetTickets}
          style={styles.cta}
          testID="get-tickets-button"
        />
        <Button
          label="Watch Trailer"
          variant="outlineInverse"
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
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  logo: {width: 220, height: 70, marginBottom: spacing.md},
  titleFallback: {textAlign: 'center', marginBottom: spacing.md},
  date: {textAlign: 'center', marginBottom: spacing.xl},
  cta: {marginTop: spacing.md, width: 216},
});
