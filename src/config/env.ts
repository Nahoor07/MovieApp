/**
 * App environment configuration.
 *
 * Replace TMDB_API_KEY with your own free key from
 * https://developer.themoviedb.org/docs/getting-started
 */
export const ENV = {
  TMDB_API_KEY: '123456abcdefg',
  TMDB_BASE_URL: 'https://api.themoviedb.org/3',
  TMDB_IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  YOUTUBE_WATCH_URL: 'https://www.youtube.com/watch?v=',
  REQUEST_TIMEOUT_MS: 15000,
} as const;
