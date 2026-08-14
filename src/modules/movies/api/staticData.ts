import type {
  Genre,
  MovieDetail,
  MovieImagesResponse,
  MovieSummary,
  MovieVideo,
  PaginatedResponse,
} from '../types';

/**
 * Bundled demo catalogue used when TMDb is unreachable or no API key is set,
 * so every screen still renders its real layout instead of an error state.
 * Image paths point at TMDb's CDN, which needs no key.
 */

export const STATIC_GENRES: Genre[] = [
  {id: 28, name: 'Action'},
  {id: 12, name: 'Adventure'},
  {id: 16, name: 'Animation'},
  {id: 35, name: 'Comedy'},
  {id: 80, name: 'Crime'},
  {id: 18, name: 'Drama'},
  {id: 14, name: 'Fantasy'},
  {id: 27, name: 'Horror'},
  {id: 878, name: 'Science Fiction'},
  {id: 53, name: 'Thriller'},
  {id: 10751, name: 'Family'},
  {id: 10752, name: 'War'},
];

type StaticMovie = MovieSummary & {
  runtime: number;
  tagline: string;
  trailerKey: string;
};

const CATALOGUE: StaticMovie[] = [
  {
    id: 550988,
    title: 'Free Guy',
    overview:
      'A bank teller discovers he is actually a background player in an open-world video game, and decides to become the hero of his own story — one he rewrites himself.',
    poster_path: '/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg',
    backdrop_path: '/6zbKgwgaaCyyBXE4Sun4oWQfQmi.jpg',
    release_date: '2021-08-11',
    vote_average: 7.6,
    genre_ids: [35, 28, 12, 878],
    runtime: 115,
    tagline: 'Get ready to game changer.',
    trailerKey: 'X2m-08cOAbc',
  },
  {
    id: 476669,
    title: "The King's Man",
    overview:
      'As a collection of history’s worst tyrants gather to plot a war to wipe out millions, one man must race against time to stop them.',
    poster_path: '/aq4Pwv5Xeuvj6HZKtxyd23e6bE9.jpg',
    backdrop_path: '/xGrTmsHYljRfHGVEyEjNRc2Yolq.jpg',
    release_date: '2021-12-22',
    vote_average: 7.0,
    genre_ids: [28, 12, 53],
    runtime: 131,
    tagline: 'Witness the origin of the very first independent intelligence agency.',
    trailerKey: 'SoBhrPUZWJI',
  },
  {
    id: 515001,
    title: 'Jojo Rabbit',
    overview:
      'A lonely German boy in the Hitler Youth discovers that his mother is hiding a Jewish girl in their attic, and must confront his blind nationalism.',
    poster_path: '/7GsM4mtM0worCtIVeiQt28HieeN.jpg',
    backdrop_path: '/agoBZfL1e9mBN7dATU3xuQMkAAY.jpg',
    release_date: '2019-10-18',
    vote_average: 8.0,
    genre_ids: [35, 18, 10752],
    runtime: 108,
    tagline: 'An anti-hate satire.',
    trailerKey: 'tL4McUzXfFI',
  },
  {
    id: 438631,
    title: 'Dune',
    overview:
      'Paul Atreides, a brilliant and gifted young man born into a great destiny, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.',
    poster_path: '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
    backdrop_path: '/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg',
    release_date: '2021-09-15',
    vote_average: 7.8,
    genre_ids: [878, 12],
    runtime: 155,
    tagline: 'Beyond fear, destiny awaits.',
    trailerKey: '8g18jFHCLXk',
  },
  {
    id: 634649,
    title: 'Spider-Man: No Way Home',
    overview:
      'Peter Parker asks Doctor Strange for help after his identity is revealed, but the spell tears open the multiverse and lets in visitors from other worlds.',
    poster_path: '/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    backdrop_path: '/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg',
    release_date: '2021-12-15',
    vote_average: 8.0,
    genre_ids: [28, 12, 878],
    runtime: 148,
    tagline: 'The Multiverse unleashed.',
    trailerKey: 'JfVOs4VSpmA',
  },
  {
    id: 566525,
    title: 'Shang-Chi and the Legend of the Ten Rings',
    overview:
      'Shang-Chi must confront the past he thought he left behind when he is drawn into the web of the mysterious Ten Rings organization.',
    poster_path: '/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg',
    backdrop_path: '/3Ib9ILRSNqPB9RJTKmM1JhcqPDS.jpg',
    release_date: '2021-09-01',
    vote_average: 7.6,
    genre_ids: [28, 12, 14],
    runtime: 132,
    tagline: 'Destiny is coming.',
    trailerKey: '8YjFbMbfXaQ',
  },
  {
    id: 568124,
    title: 'Encanto',
    overview:
      'The Madrigals are an extraordinary family who live hidden in the mountains of Colombia, where every child has a magical gift — every child but Mirabel.',
    poster_path: '/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg',
    backdrop_path: '/3G1Q5xF40HkUBJXxt2DQgQzKTp5.jpg',
    release_date: '2021-11-24',
    vote_average: 7.7,
    genre_ids: [16, 35, 10751, 14],
    runtime: 102,
    tagline: 'There’s a little magic in all of us… almost all of us.',
    trailerKey: 'CaimKeDcudo',
  },
  {
    id: 370172,
    title: 'No Time to Die',
    overview:
      'Bond has left active service when his old CIA friend turns up asking for help, leading him onto the trail of a villain armed with dangerous new technology.',
    poster_path: '/iUgygt3fscRoKWCV1d0C7FbM9TP.jpg',
    backdrop_path: '/4pOO1SEUtV18GQAOfHUdJKedIRA.jpg',
    release_date: '2021-09-29',
    vote_average: 7.4,
    genre_ids: [28, 12, 53],
    runtime: 163,
    tagline: 'The mission that changes everything begins…',
    trailerKey: 'BIhNsAtPbPI',
  },
  {
    id: 524434,
    title: 'Eternals',
    overview:
      'The Eternals, a race of immortal beings with superhuman powers who have secretly lived on Earth for thousands of years, reunite to battle the evil Deviants.',
    poster_path: '/bcCBq9N1EMo3daNIjWJ8kYvrQm6.jpg',
    backdrop_path: '/4tFrKQ2Ol0PmGN0dJPRcyDsRK1A.jpg',
    release_date: '2021-11-03',
    vote_average: 7.1,
    genre_ids: [28, 12, 14, 878],
    runtime: 156,
    tagline: 'In the beginning…',
    trailerKey: 'x_me3xsvDgk',
  },
  {
    id: 580489,
    title: 'Venom: Let There Be Carnage',
    overview:
      'Eddie Brock is still struggling to coexist with the shape-shifting extraterrestrial Venom when serial killer Cletus Kasady becomes the host of Carnage.',
    poster_path: '/rjkmN1dniUHVYAtwuV3Tji7FsDO.jpg',
    backdrop_path: '/70AV2Xx5FQYj20labp0EGdbjIse.jpg',
    release_date: '2021-09-30',
    vote_average: 6.8,
    genre_ids: [878, 28, 12],
    runtime: 97,
    tagline: 'There will be carnage.',
    trailerKey: '-FZ-pPFAjYY',
  },
  {
    id: 508943,
    title: 'Luca',
    overview:
      'A boy experiences an unforgettable summer on the Italian Riviera, shadowed by a secret: he is a sea monster from another world just below the surface.',
    poster_path: '/jTswp6KyDYKtvC52GbHagrZbGvD.jpg',
    backdrop_path: '/rMYK9hzOZUwmpxLTLB0YoV0RjHt.jpg',
    release_date: '2021-06-17',
    vote_average: 7.8,
    genre_ids: [16, 35, 10751, 14],
    runtime: 95,
    tagline: 'Every summer has a story.',
    trailerKey: 'mYfJxlgR2jw',
  },
  {
    id: 447365,
    title: 'Guardians of the Galaxy Vol. 3',
    overview:
      'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and one of their own — a mission that could mean the end of the Guardians.',
    poster_path: '/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg',
    backdrop_path: '/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg',
    release_date: '2023-05-03',
    vote_average: 8.0,
    genre_ids: [878, 12, 28],
    runtime: 150,
    tagline: 'Once more with feeling.',
    trailerKey: 'u3V5KDHRQvk',
  },
];

const toSummary = (movie: StaticMovie): MovieSummary => ({
  id: movie.id,
  title: movie.title,
  overview: movie.overview,
  poster_path: movie.poster_path,
  backdrop_path: movie.backdrop_path,
  release_date: movie.release_date,
  vote_average: movie.vote_average,
  genre_ids: movie.genre_ids,
});

export const STATIC_MOVIES: MovieSummary[] = CATALOGUE.map(toSummary);

const findMovie = (movieId: number): StaticMovie =>
  CATALOGUE.find(movie => movie.id === movieId) ?? CATALOGUE[0];

const paginate = (
  results: MovieSummary[],
  page: number,
): PaginatedResponse<MovieSummary> => ({
  page,
  results: page === 1 ? results : [],
  total_pages: 1,
  total_results: results.length,
});

export const staticUpcomingMovies = (page = 1) => paginate(STATIC_MOVIES, page);

export const staticSearchMovies = (query: string, page = 1) => {
  const needle = query.trim().toLowerCase();
  return paginate(
    STATIC_MOVIES.filter(movie => movie.title.toLowerCase().includes(needle)),
    page,
  );
};

export const staticMovieDetail = (movieId: number): MovieDetail => {
  const movie = findMovie(movieId);
  const {genre_ids: genreIds, ...summary} = toSummary(movie);

  return {
    ...summary,
    runtime: movie.runtime,
    tagline: movie.tagline,
    status: 'Released',
    genres: STATIC_GENRES.filter(genre => genreIds?.includes(genre.id)),
  };
};

export const staticMovieVideos = (movieId: number): MovieVideo[] => {
  const movie = findMovie(movieId);

  return [
    {
      id: `static-${movie.id}`,
      key: movie.trailerKey,
      name: `${movie.title} — Official Trailer`,
      site: 'YouTube',
      type: 'Trailer',
      official: true,
      published_at: movie.release_date,
    },
  ];
};

export const staticMovieImages = (movieId: number): MovieImagesResponse => {
  const movie = findMovie(movieId);

  return {
    id: movie.id,
    backdrops: movie.backdrop_path
      ? [
          {
            file_path: movie.backdrop_path,
            width: 1920,
            height: 1080,
            aspect_ratio: 16 / 9,
          },
        ]
      : [],
    posters: movie.poster_path
      ? [
          {
            file_path: movie.poster_path,
            width: 1000,
            height: 1500,
            aspect_ratio: 2 / 3,
          },
        ]
      : [],
    logos: [],
  };
};

/** Artwork for the category tiles — first catalogue movie in each genre. */
export const staticDiscoverByGenre = (genreId: number): MovieSummary[] =>
  STATIC_MOVIES.filter(movie => movie.genre_ids?.includes(genreId));
