import {useQuery} from '@tanstack/react-query';
import {discoverByGenre, fetchGenres} from '../api/moviesApi';
import {movieKeys} from '../api/queryKeys';

/** How many category tiles the search landing screen shows. */
const TILE_COUNT = 10;

export type GenreTile = {
  id: number;
  name: string;
  backdropPath: string | null;
};

/**
 * TMDb genres carry no artwork, so each tile borrows the backdrop of a popular
 * movie in that genre — one request per tile, cached for a day.
 */
export const useGenreShowcase = () =>
  useQuery({
    queryKey: movieKeys.genreShowcase(),
    queryFn: async (): Promise<GenreTile[]> => {
      const genres = (await fetchGenres()).slice(0, TILE_COUNT);

      return Promise.all(
        genres.map(async genre => {
          try {
            const movies = await discoverByGenre(genre.id);
            return {
              id: genre.id,
              name: genre.name,
              backdropPath: movies[0]?.backdrop_path ?? null,
            };
          } catch {
            // A missing tile image must not fail the whole grid.
            return {id: genre.id, name: genre.name, backdropPath: null};
          }
        }),
      );
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
