import { useQuery } from '@tanstack/react-query';
import { fetchMovieVideos } from '../api/moviesApi';
import { movieKeys } from '../api/queryKeys';
import type { MovieVideo } from '../types';

const pickBestTrailer = (videos: MovieVideo[]): MovieVideo | undefined => {
  const youtube = videos.filter(video => video.site === 'YouTube' && video.key);

  return (
    youtube.find(v => v.type === 'Trailer' && v.official) ??
    youtube.find(v => v.type === 'Trailer') ??
    youtube.find(v => v.type === 'Teaser') ??
    youtube[0]
  );
};

export const useMovieTrailer = (movieId: number) =>
  useQuery({
    queryKey: movieKeys.videos(movieId),
    queryFn: () => fetchMovieVideos(movieId),
    enabled: Number.isFinite(movieId),
    select: pickBestTrailer,
  });
