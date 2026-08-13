export type Genre = {
  id: number;
  name: string;
};

/** Shape returned by list endpoints (upcoming, search). */
export type MovieSummary = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  vote_average: number;
  genre_ids?: number[];
};

/** Shape returned by /movie/{id}. */
export type MovieDetail = Omit<MovieSummary, 'genre_ids'> & {
  genres: Genre[];
  runtime: number | null;
  tagline?: string;
  status?: string;
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type MovieVideo = {
  id: string;
  key: string;
  name: string;
  site: 'YouTube' | 'Vimeo' | string;
  type: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette' | string;
  official: boolean;
  published_at?: string;
};

export type MovieImage = {
  file_path: string;
  width: number;
  height: number;
  aspect_ratio: number;
};

export type MovieImagesResponse = {
  id: number;
  backdrops: MovieImage[];
  posters: MovieImage[];
  logos: MovieImage[];
};
