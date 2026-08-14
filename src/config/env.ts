
export const ENV = {
  TMDB_API_KEY: '97c495dcd737517211be50ae1961bf88',
  TMDB_BASE_URL: 'https://api.themoviedb.org/3',
  TMDB_IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  YOUTUBE_WATCH_URL: 'https://www.youtube.com/watch?v=',
  REQUEST_TIMEOUT_MS: 15000,

  USE_STATIC_FALLBACK: true,
} as const;

const PLACEHOLDER_API_KEY = '123456abcdefg';

const configuredApiKey: string = ENV.TMDB_API_KEY;

export const hasTmdbApiKey =
  configuredApiKey.length > 0 && configuredApiKey !== PLACEHOLDER_API_KEY;
