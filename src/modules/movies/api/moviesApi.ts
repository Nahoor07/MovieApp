import {ENV, hasTmdbApiKey} from '@config/env';
import {httpClient} from '@services/api';
import type {
  Genre,
  MovieDetail,
  MovieImagesResponse,
  MovieSummary,
  MovieVideo,
  PaginatedResponse,
} from '../types';
import {
  STATIC_GENRES,
  staticDiscoverByGenre,
  staticMovieDetail,
  staticMovieImages,
  staticMovieVideos,
  staticSearchMovies,
  staticUpcomingMovies,
} from './staticData';

/** No usable key: never call TMDb, serve the bundled catalogue outright. */
export const isStaticOnly = ENV.USE_STATIC_FALLBACK && !hasTmdbApiKey;

/**
 * Runs the real request, falling back to bundled data when TMDb is unusable so
 * the UI keeps its populated layout instead of collapsing into an error state.
 */
const withStaticFallback = async <T>(
  request: () => Promise<T>,
  fallback: () => T,
): Promise<T> => {
  if (isStaticOnly) {
    return fallback();
  }

  if (!ENV.USE_STATIC_FALLBACK) {
    return request();
  }

  try {
    return await request();
  } catch (error) {
    console.warn(
      '[moviesApi] TMDb request failed, using static data:',
      (error as Error).message,
    );
    return fallback();
  }
};

/** GET /movie/upcoming */
export const fetchUpcomingMovies = (
  page = 1,
): Promise<PaginatedResponse<MovieSummary>> =>
  withStaticFallback(async () => {
    const {data} = await httpClient.get<PaginatedResponse<MovieSummary>>(
      '/movie/upcoming',
      {params: {page}},
    );
    return data;
  }, () => staticUpcomingMovies(page));

/** GET /movie/{id} */
export const fetchMovieDetail = (movieId: number): Promise<MovieDetail> =>
  withStaticFallback(async () => {
    const {data} = await httpClient.get<MovieDetail>(`/movie/${movieId}`);
    return data;
  }, () => staticMovieDetail(movieId));

/** GET /movie/{id}/videos */
export const fetchMovieVideos = (movieId: number): Promise<MovieVideo[]> =>
  withStaticFallback(async () => {
    const {data} = await httpClient.get<{id: number; results: MovieVideo[]}>(
      `/movie/${movieId}/videos`,
    );
    return data.results;
  }, () => staticMovieVideos(movieId));

/** GET /movie/{id}/images */
export const fetchMovieImages = (
  movieId: number,
): Promise<MovieImagesResponse> =>
  withStaticFallback(async () => {
    const {data} = await httpClient.get<MovieImagesResponse>(
      `/movie/${movieId}/images`,
      // include_image_language keeps text-free artwork available as a fallback.
      {params: {include_image_language: 'en,null'}},
    );
    return data;
  }, () => staticMovieImages(movieId));

/** GET /search/movie */
export const searchMovies = (
  query: string,
  page = 1,
): Promise<PaginatedResponse<MovieSummary>> =>
  withStaticFallback(async () => {
    const {data} = await httpClient.get<PaginatedResponse<MovieSummary>>(
      '/search/movie',
      {params: {query, page, include_adult: false}},
    );
    return data;
  }, () => staticSearchMovies(query, page));

/** GET /genre/movie/list */
export const fetchGenres = (): Promise<Genre[]> =>
  withStaticFallback(async () => {
    const {data} = await httpClient.get<{genres: Genre[]}>('/genre/movie/list');
    return data.genres;
  }, () => STATIC_GENRES);

/** GET /discover/movie — used to source artwork for the category tiles. */
export const discoverByGenre = (genreId: number): Promise<MovieSummary[]> =>
  withStaticFallback(async () => {
    const {data} = await httpClient.get<PaginatedResponse<MovieSummary>>(
      '/discover/movie',
      {
        params: {
          with_genres: genreId,
          sort_by: 'popularity.desc',
          include_adult: false,
        },
      },
    );
    return data.results;
  }, () => staticDiscoverByGenre(genreId));
