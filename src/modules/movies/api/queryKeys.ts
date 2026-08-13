/** Centralised cache keys so invalidation stays predictable. */
export const movieKeys = {
  all: ['movies'] as const,
  upcoming: () => [...movieKeys.all, 'upcoming'] as const,
  detail: (id: number) => [...movieKeys.all, 'detail', id] as const,
  videos: (id: number) => [...movieKeys.all, 'videos', id] as const,
  images: (id: number) => [...movieKeys.all, 'images', id] as const,
  search: (query: string) => [...movieKeys.all, 'search', query] as const,
  genres: () => [...movieKeys.all, 'genres'] as const,
  genreShowcase: () => [...movieKeys.all, 'genre-showcase'] as const,
};
