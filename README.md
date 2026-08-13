# MovieApp

A React Native (CLI) app that lists upcoming movies from The Movie Database
(TMDb), lets you view details, play trailers full-screen, search titles, and pick
seats in a cinema hall.

## Features

| Screen | What it does |
| --- | --- |
| **Watch (Movie List)** | `GET /movie/upcoming` — infinite-scrolling list of upcoming movies with pull-to-refresh |
| **Movie Detail** | `GET /movie/{id}` + `GET /movie/{id}/images` — backdrop hero with the movie's **logo artwork**, genres, overview, "Get Tickets" and "Watch Trailer" |
| **Trailer Player** | `GET /movie/{id}/videos` — full-screen YouTube player, autoplays, closes itself when the trailer ends, dismissible with **Done** |
| **Search** | `GET /search/movie` — three states matching the design: category grid when idle, "Top Results" while typing, "N Results Found" once submitted |
| **Showtime** | UI only — date strip and horizontally scrolling showtime cards, each with a miniature hall preview |
| **Seat Mapping** | UI only — hall map with aisles and row numbers, zoom controls, seat legend, per-seat chips and a live total |

The search landing grid borrows a popular movie's backdrop per genre
(`GET /discover/movie`) because TMDb genres carry no artwork of their own.

## Getting started

### 1. Add your TMDb API key

The assignment key is a placeholder. Get a free key from
[TMDb](https://developer.themoviedb.org/docs/getting-started) and set it in
[src/config/env.ts](src/config/env.ts):

```ts
export const ENV = {
  TMDB_API_KEY: 'your_key_here',
  ...
};
```

Without a valid key every request returns `401` and the app shows a clear error
telling you to update this file.

### 2. Install

```bash
npm install
cd ios && bundle install && bundle exec pod install && cd ..
```

### 3. Run

```bash
npm start          # Metro
npm run ios        # iOS simulator
npm run android    # Android emulator
```

### Checks

```bash
npx tsc --noEmit   # types
npm run lint       # eslint
npm test           # jest
```

## Architecture

Feature-modular. Each module owns its API calls, hooks, components, and screens,
so a feature can be added or removed without touching the others. No file
exceeds 300 lines.

```
src/
├── app/                    App root, providers, error boundary
├── config/                 env.ts — API key, base URLs, timeouts
├── navigation/             RootNavigator, TabNavigator, route types
├── services/api/           axios client, error normalizer, QueryClient
├── shared/                 Cross-feature building blocks
│   ├── components/         AppText, Button, Chip, Loader, ErrorState,
│   │                       EmptyState, PosterImage, SearchBar, Screen
│   ├── hooks/              useDebouncedValue
│   └── utils/              date, image URL helpers
├── theme/                  colors, spacing, radius, typography tokens
└── modules/
    ├── movies/             api/ hooks/ components/ screens/ types.ts
    ├── trailer/            screens/TrailerScreen.tsx
    └── booking/            data/ hooks/ components/ screens/ types.ts
```

### Key decisions

- **TanStack Query** for all server state — caching, retries, pagination, and
  loading/error states come free, so screens stay presentational. 4xx responses
  are never retried (see [queryClient.ts](src/services/api/queryClient.ts)).
- **One axios instance** injects `api_key` on every request, so no feature
  module deals with auth. Failures are normalized into a typed `ApiError` with a
  user-readable message.
- **Path aliases** (`@modules`, `@shared`, `@theme`, …) configured in both
  `babel.config.js` and `tsconfig.json` — no `../../../` imports.
- **Design tokens** in `src/theme` rather than inline hex values, so restyling
  is a one-file change. **Poppins** (Regular/Medium/SemiBold/Bold) ships in
  `src/assets/fonts` and is linked to both platforms via `react-native.config.js`
  — type styles reference `fontFamily`, never `fontWeight`, since RN needs the
  concrete family name to pick the right cut.
- **Trailer selection** prefers an official YouTube trailer, then any trailer,
  then a teaser — TMDb video lists are inconsistent
  ([useMovieTrailer.ts](src/modules/movies/hooks/useMovieTrailer.ts)).
- **Seat mapping is deliberately UI-only**, as specified. Selection lives in
  local state via `useSeatSelection`; no booking request is made.

## Notes and scope

- The Figma file itself is not readable by this account (the MCP integration
  needs *edit* access), so the UI was built from exported screenshots of the
  design. Tokens are centralized in [src/theme/colors.ts](src/theme/colors.ts),
  [src/theme/spacing.ts](src/theme/spacing.ts), and
  [src/theme/typography.ts](src/theme/typography.ts) if anything needs nudging.
- Dashboard, Media Library, and More tabs render labelled placeholders — they
  are outside the assignment scope.
- Checkout after seat selection is out of scope and shows a confirmation alert.

## Requirements

- Node ≥ 20.19 (the project targets React Native 0.83)
- Ruby + Bundler for CocoaPods, Xcode for iOS, JDK 17 for Android

### Toolchain notes

Two version constraints are deliberate — please don't bump them blindly:

- **`react-native-screens` is pinned to `4.11.1`.** Versions from ~4.2x use
  codegen syntax (`HostInstance`) that React Native 0.83's Babel plugin cannot
  parse, which breaks the Metro bundle with
  `The first argument of method blur must be of type React.ElementRef<>`.
- **The Gemfile adds `gem 'nkf'`.** Ruby 3.4 dropped `kconv` from the standard
  library, and the pinned `xcodeproj` (< 1.26) still requires it, so
  `pod install` fails with `cannot load such file -- kconv` without it.

React Native 0.83 is used rather than 0.81 because 0.81's bundled `fmt`
library fails to compile against Xcode 26's Clang (`call to consteval function
... is not a constant expression`).
