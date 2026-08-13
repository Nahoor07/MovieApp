import {httpClient} from '@services/api';
import type {
  Genre,
  MovieDetail,
  MovieImagesResponse,
  MovieSummary,
  MovieVideo,
  PaginatedResponse,
} from '../types';

/** GET /movie/upcoming */
export const fetchUpcomingMovies = async (
  page = 1,
): Promise<PaginatedResponse<MovieSummary>> => {
  const {data} = await httpClient.get<PaginatedResponse<MovieSummary>>(
    '/movie/upcoming',
    {params: {page}},
  );
  return data;
};

/** GET /movie/{id} */
export const fetchMovieDetail = async (movieId: number): Promise<MovieDetail> => {
  const {data} = await httpClient.get<MovieDetail>(`/movie/${movieId}`);
  return data;
};

/** GET /movie/{id}/videos */
export const fetchMovieVideos = async (
  movieId: number,
): Promise<MovieVideo[]> => {
  const {data} = await httpClient.get<{id: number; results: MovieVideo[]}>(
    `/movie/${movieId}/videos`,
  );
  return data.results;
};

/** GET /movie/{id}/images */
export const fetchMovieImages = async (
  movieId: number,
): Promise<MovieImagesResponse> => {
  const {data} = await httpClient.get<MovieImagesResponse>(
    `/movie/${movieId}/images`,
    // include_image_language keeps text-free artwork available as a fallback.
    {params: {include_image_language: 'en,null'}},
  );
  return data;
};

/** GET /search/movie */
export const searchMovies = async (
  query: string,
  page = 1,
): Promise<PaginatedResponse<MovieSummary>> => {
  const {data} = await httpClient.get<PaginatedResponse<MovieSummary>>(
    '/search/movie',
    {params: {query, page, include_adult: false}},
  );
  return data;
};

/** GET /genre/movie/list */
export const fetchGenres = async (): Promise<Genre[]> => {
  const {data} = await httpClient.get<{genres: Genre[]}>('/genre/movie/list');
  return data.genres;
};

/** GET /discover/movie — used to source artwork for the category tiles. */
export const discoverByGenre = async (
  genreId: number,
): Promise<MovieSummary[]> => {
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
};
