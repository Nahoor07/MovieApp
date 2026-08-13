import React, {useCallback} from 'react';
import {ActivityIndicator, FlatList, RefreshControl, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {EmptyState, ErrorState, Loader, Screen} from '@shared/components';
import {colors, spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';
import {MovieListCard} from '../components/MovieListCard';
import {ScreenHeader} from '../components/ScreenHeader';
import {useUpcomingMovies} from '../hooks';
import type {MovieSummary} from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const WatchScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {
    movies,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useUpcomingMovies();

  const openDetail = useCallback(
    (movie: MovieSummary) =>
      navigation.navigate('MovieDetail', {movieId: movie.id, title: movie.title}),
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: MovieSummary}) => (
      <MovieListCard movie={item} onPress={openDetail} />
    ),
    [openDetail],
  );

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <Screen>
      <ScreenHeader
        title="Watch"
        actionIcon="search"
        actionLabel="Search movies"
        onActionPress={() => navigation.navigate('Search')}
      />

      {isLoading ? (
        <Loader message="Loading upcoming movies" />
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={refetch} />
      ) : (
        <FlatList
          data={movies}
          keyExtractor={item => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching && !isFetchingNextPage}
              onRefresh={refetch}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <EmptyState
              title="No upcoming movies"
              message="Pull down to refresh and try again."
            />
          }
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator
                color={colors.primary}
                style={styles.footerLoader}
              />
            ) : null
          }
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  list: {padding: spacing.xl, paddingBottom: spacing.xxl},
  footerLoader: {marginBottom: spacing.xl},
});
