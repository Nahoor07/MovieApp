import {useMemo} from 'react';
import {useInfiniteQuery} from '@tanstack/react-query';
import {fetchUpcomingMovies} from '../api/moviesApi';
import {movieKeys} from '../api/queryKeys';
import type {MovieSummary} from '../types';

/** Paginated upcoming movies, flattened into a single list for the FlatList. */
export const useUpcomingMovies = () => {
  const query = useInfiniteQuery({
    queryKey: movieKeys.upcoming(),
    queryFn: ({pageParam}) => fetchUpcomingMovies(pageParam),
    initialPageParam: 1,
    getNextPageParam: lastPage =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
  });

  const movies = useMemo<MovieSummary[]>(
    () => query.data?.pages.flatMap(page => page.results) ?? [],
    [query.data],
  );

  return {...query, movies};
};
