import {useQuery} from '@tanstack/react-query';
import {fetchMovieDetail, fetchMovieImages} from '../api/moviesApi';
import {movieKeys} from '../api/queryKeys';

export const useMovieDetail = (movieId: number) =>
  useQuery({
    queryKey: movieKeys.detail(movieId),
    queryFn: () => fetchMovieDetail(movieId),
    enabled: Number.isFinite(movieId),
  });

/**
 * Artwork for the detail hero. Falls back to the widest backdrop available
 * so the header still renders when the movie has no curated image.
 */
export const useMovieImages = (movieId: number) =>
  useQuery({
    queryKey: movieKeys.images(movieId),
    queryFn: () => fetchMovieImages(movieId),
    enabled: Number.isFinite(movieId),
    select: data => ({
      backdrop: data.backdrops[0]?.file_path,
      poster: data.posters[0]?.file_path,
      logo: data.logos[0]?.file_path,
    }),
  });
