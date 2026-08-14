/**
 * App environment configuration.
 *
 * Replace TMDB_API_KEY with your own free key from
 * https://developer.themoviedb.org/docs/getting-started
 */
export const ENV = {
  TMDB_API_KEY: '97c495dcd737517211be50ae1961bf88',
  TMDB_BASE_URL: 'https://api.themoviedb.org/3',
  TMDB_IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  YOUTUBE_WATCH_URL: 'https://www.youtube.com/watch?v=',
  REQUEST_TIMEOUT_MS: 15000,
  /**
   * When true the app serves its bundled demo catalogue instead of showing an
   * error — always if the key above is still the placeholder, otherwise only
   * when a TMDb request fails. Set to false to surface real API errors.
   */
  USE_STATIC_FALLBACK: true,
} as const;

/** The shipped placeholder — anything else is treated as a real TMDb key. */
const PLACEHOLDER_API_KEY = '123456abcdefg';

// Widened to string so the check survives `as const` narrowing the literal.
const configuredApiKey: string = ENV.TMDB_API_KEY;

export const hasTmdbApiKey =
  configuredApiKey.length > 0 && configuredApiKey !== PLACEHOLDER_API_KEY;
