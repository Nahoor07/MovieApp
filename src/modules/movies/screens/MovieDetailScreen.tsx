import React, {useCallback} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {NativeStackNavigationProp, NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppText, ErrorState, Loader, Screen} from '@shared/components';
import {formatRuntime} from '@shared/utils/date';
import {colors, spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';
import {GenreList} from '../components/GenreList';
import {MovieHero} from '../components/MovieHero';
import {useMovieDetail, useMovieImages, useMovieTrailer} from '../hooks';

type Props = NativeStackScreenProps<RootStackParamList, 'MovieDetail'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export const MovieDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {params} = useRoute<Props['route']>();
  const {movieId, title} = params;

  const detail = useMovieDetail(movieId);
  const images = useMovieImages(movieId);
  const trailer = useMovieTrailer(movieId);

  const openTrailer = useCallback(() => {
    if (trailer.data?.key) {
      navigation.navigate('Trailer', {
        videoKey: trailer.data.key,
        title: detail.data?.title ?? title,
      });
    }
  }, [trailer.data, navigation, detail.data?.title, title]);

  const openSeatMapping = useCallback(
    () =>
      navigation.navigate('Showtime', {
        movieId,
        title: detail.data?.title ?? title,
        releaseDate: detail.data?.release_date,
      }),
    [navigation, movieId, detail.data, title],
  );

  if (detail.isLoading) {
    return (
      <Screen>
        <Loader message="Loading movie" />
      </Screen>
    );
  }

  if (detail.isError || !detail.data) {
    return (
      <Screen>
        <ErrorState
          message={detail.error?.message}
          onRetry={detail.refetch}
        />
      </Screen>
    );
  }

  const movie = detail.data;
  const runtime = formatRuntime(movie.runtime);
  // Prefer curated artwork from /images, fall back to the detail backdrop.
  const backdrop = images.data?.backdrop ?? movie.backdrop_path;

  return (
    <Screen edges={[]} statusBarStyle="light-content">
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <MovieHero
          title={movie.title}
          backdropPath={backdrop}
          logoPath={images.data?.logo}
          releaseDate={movie.release_date}
          onBack={navigation.goBack}
          onGetTickets={openSeatMapping}
          onWatchTrailer={openTrailer}
          trailerLoading={trailer.isLoading}
          trailerDisabled={!trailer.isLoading && !trailer.data?.key}
        />

        <GenreList genres={movie.genres} />

        <View style={styles.section}>
          <AppText variant="sectionTitle">Overview</AppText>
          <AppText variant="body" style={styles.overview}>
            {movie.overview || 'No overview available for this title yet.'}
          </AppText>
          {runtime ? (
            <AppText variant="caption" style={styles.meta}>
              {`Runtime · ${runtime}`}
            </AppText>
          ) : null}
        </View>
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  // The lower half is white in the design, not the app canvas grey.
  content: {paddingBottom: spacing.xxxl, backgroundColor: colors.headerBackground},
  section: {paddingHorizontal: spacing.xl, paddingTop: spacing.xl},
  overview: {marginTop: spacing.md, lineHeight: 22, color: colors.textMuted},
  meta: {marginTop: spacing.md},
});
