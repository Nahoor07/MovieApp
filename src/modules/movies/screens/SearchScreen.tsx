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
import {spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';
import {ScreenHeader} from '../components/ScreenHeader';
import {SearchResultRow} from '../components/SearchResultRow';
import {useGenreMap, useMovieSearch} from '../hooks';
import type {MovieSummary} from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const [term, setTerm] = useState('');
  const search = useMovieSearch(term);
  const genreMap = useGenreMap();

  const openDetail = useCallback(
    (movie: MovieSummary) => {
      Keyboard.dismiss();
      navigation.navigate('MovieDetail', {movieId: movie.id, title: movie.title});
    },
    [navigation],
  );

  const genreLabelFor = useCallback(
    (movie: MovieSummary) =>
      movie.genre_ids
        ?.map(id => genreMap.get(id))
        .filter(Boolean)
        .slice(0, 2)
        .join(' · '),
    [genreMap],
  );

  const renderItem = useCallback(
    ({item}: {item: MovieSummary}) => (
      <SearchResultRow
        movie={item}
        genreLabel={genreLabelFor(item)}
        onPress={openDetail}
      />
    ),
    [genreLabelFor, openDetail],
  );

  const renderBody = () => {
    if (!search.enabled) {
      return (
        <EmptyState
          icon="search-outline"
          title="Search for movies"
          message="Type at least two characters to see results."
        />
      );
    }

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
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          search.movies.length > 0 ? (
            <ResultsCount count={search.data?.total_results ?? 0} />
          ) : null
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
      <ScreenHeader title="Search" onBack={navigation.goBack} />
      <View style={styles.searchWrapper}>
        <SearchBar value={term} onChangeText={setTerm} autoFocus />
      </View>
      {renderBody()}
    </Screen>
  );
};

const ResultsCount: React.FC<{count: number}> = ({count}) => (
  <View style={styles.countRow}>
    <AppText variant="caption">
      {`${count} result${count === 1 ? '' : 's'}`}
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  searchWrapper: {paddingHorizontal: spacing.xl, paddingVertical: spacing.md},
  list: {paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl},
  countRow: {paddingBottom: spacing.sm},
});
