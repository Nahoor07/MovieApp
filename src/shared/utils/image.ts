import { ENV } from '@config/env';

export type ImageSize = 'w185' | 'w342' | 'w500' | 'w780' | 'original';

export const buildImageUrl = (
  path?: string | null,
  size: ImageSize = 'w500',
): string | undefined =>
  path ? `${ENV.TMDB_IMAGE_BASE_URL}/${size}${path}` : undefined;
