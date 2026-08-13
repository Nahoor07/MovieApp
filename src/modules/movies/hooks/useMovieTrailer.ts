import {useQuery} from '@tanstack/react-query';
import {fetchMovieVideos} from '../api/moviesApi';
import {movieKeys} from '../api/queryKeys';
import type {MovieVideo} from '../types';

/** Prefers an official YouTube trailer, then any trailer, then any teaser. */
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
