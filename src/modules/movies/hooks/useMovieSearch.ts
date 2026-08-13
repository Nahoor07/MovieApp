import {useMemo} from 'react';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {useDebouncedValue} from '@shared/hooks/useDebouncedValue';
import {fetchGenres, searchMovies} from '../api/moviesApi';
import {movieKeys} from '../api/queryKeys';

const MIN_QUERY_LENGTH = 2;

/** Debounced search; idle until the user types at least two characters. */
export const useMovieSearch = (rawQuery: string) => {
  const query = useDebouncedValue(rawQuery.trim(), 400);
  const enabled = query.length >= MIN_QUERY_LENGTH;

  const result = useQuery({
    queryKey: movieKeys.search(query),
    queryFn: () => searchMovies(query),
    enabled,
    placeholderData: keepPreviousData,
  });

  return {
    ...result,
    query,
    enabled,
    movies: result.data?.results ?? [],
    isDebouncing: enabled && rawQuery.trim() !== query,
  };
};

/** Genre id -> name lookup, used to label search results. */
export const useGenreMap = () => {
  const {data} = useQuery({
    queryKey: movieKeys.genres(),
    queryFn: fetchGenres,
    staleTime: 24 * 60 * 60 * 1000,
  });

  return useMemo(() => {
    const map = new Map<number, string>();
    data?.forEach(genre => map.set(genre.id, genre.name));
    return map;
  }, [data]);
};
