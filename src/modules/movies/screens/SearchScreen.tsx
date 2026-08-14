import React, {useCallback, useState} from 'react';
import {FlatList, Keyboard, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {
  AppText,
  EmptyState,
  ErrorState,
  Loader,
  Screen,
  SearchBar,
} from '@shared/components';
import {colors, spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';
import {CategoryTile} from '../components/CategoryTile';
import {ResultsHeader} from '../components/ResultsHeader';
import {SearchResultRow} from '../components/SearchResultRow';
import {useGenreMap, useMovieSearch} from '../hooks';
import {useGenreShowcase, type GenreTile} from '../hooks/useGenreShowcase';
import type {MovieSummary} from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * Three states, matching the design:
 * 1. idle      -> category grid
 * 2. typing    -> "Top Results" list
 * 3. submitted -> "N Results Found" header, search bar hidden
 */
export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const [term, setTerm] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const search = useMovieSearch(term);
  const genreMap = useGenreMap();
  const showcase = useGenreShowcase();

  const openDetail = useCallback(
    (movie: MovieSummary) => {
      Keyboard.dismiss();
      navigation.navigate('MovieDetail', {movieId: movie.id, title: movie.title});
    },
    [navigation],
  );

  /** First press clears a typed query; on an empty field it leaves search. */
  const onCancel = useCallback(() => {
    setSubmitted(false);
    if (term.length > 0) {
      setTerm('');
      return;
    }
    Keyboard.dismiss();
    navigation.goBack();
  }, [term, navigation]);

  const onTilePress = useCallback((tile: GenreTile) => {
    setTerm(tile.name);
    setSubmitted(false);
  }, []);

  const genreLabelFor = useCallback(
    (movie: MovieSummary) =>
      movie.genre_ids
        ?.map(id => genreMap.get(id))
        .filter(Boolean)
        .slice(0, 2)
        .join(' · '),
    [genreMap],
  );

  const renderResult = useCallback(
    ({item}: {item: MovieSummary}) => (
      <SearchResultRow
        movie={item}
        genreLabel={genreLabelFor(item)}
        onPress={openDetail}
      />
    ),
    [genreLabelFor, openDetail],
  );

  const renderCategories = () => {
    if (showcase.isLoading) {
      return <Loader message="Loading categories" />;
    }
    if (showcase.isError) {
      return (
        <ErrorState message={showcase.error?.message} onRetry={showcase.refetch} />
      );
    }
    return (
      <FlatList
        data={showcase.data ?? []}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderItem={({item}) => (
          <CategoryTile tile={item} onPress={onTilePress} />
        )}
      />
    );
  };

  const renderResults = () => {
    if (search.isLoading || search.isDebouncing) {
      return <Loader message="Searching" />;
    }
    if (search.isError) {
      return <ErrorState message={search.error?.message} onRetry={search.refetch} />;
    }
    return (
      <FlatList
        data={search.movies}
        keyExtractor={item => String(item.id)}
        renderItem={renderResult}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          !submitted && search.movies.length > 0 ? <TopResultsLabel /> : null
        }
        ListEmptyComponent={
          <EmptyState
            title={`No results for "${search.query}"`}
            message="Try a different title or check the spelling."
          />
        }
      />
    );
  };

  return (
    <Screen>
      {submitted ? (
        <ResultsHeader
          count={search.data?.total_results ?? search.movies.length}
          onBack={() => setSubmitted(false)}
        />
      ) : (
        <View style={styles.searchWrapper}>
          <SearchBar
            value={term}
            onChangeText={text => {
              setTerm(text);
              setSubmitted(false);
            }}
            onSubmit={() => search.enabled && setSubmitted(true)}
            onCancel={onCancel}
            autoFocus
          />
        </View>
      )}

      {search.enabled ? renderResults() : renderCategories()}
    </Screen>
  );
};

const TopResultsLabel: React.FC = () => (
  <View style={styles.topResults}>
    <AppText variant="label">Top Results</AppText>
    <View style={styles.divider} />
  </View>
);

const styles = StyleSheet.create({
  searchWrapper: {
    backgroundColor: colors.headerBackground,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  grid: {padding: spacing.xl, paddingBottom: spacing.xxxl},
  column: {gap: spacing.lg, marginBottom: spacing.lg},
  list: {paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl},
  topResults: {paddingTop: spacing.lg},
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginTop: spacing.sm,
  },
});
