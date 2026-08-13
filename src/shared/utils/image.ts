import {ENV} from '@config/env';

export type ImageSize = 'w185' | 'w342' | 'w500' | 'w780' | 'original';

/** Builds a full TMDb image URL, or undefined when the path is missing. */
export const buildImageUrl = (
  path?: string | null,
  size: ImageSize = 'w500',
): string | undefined =>
  path ? `${ENV.TMDB_IMAGE_BASE_URL}/${size}${path}` : undefined;
