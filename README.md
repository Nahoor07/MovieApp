# MovieApp

A React Native (CLI) app for a cinema: browse upcoming movies from The Movie
Database (TMDb), read details, play trailers full-screen, search the catalogue,
then pick a showtime, choose seats and keep the ticket on the device.

<p align="center">
  <img src="docs/screenshots/watch.png" alt="Watch — upcoming movies" width="260" />
</p>

<!--
  Capture the rest with ./scripts/screenshot.sh <name> (booted simulator) and
  uncomment the row below:

<p align="center">
  <img src="docs/screenshots/detail.png" width="260" />
  <img src="docs/screenshots/seat-map.png" width="260" />
  <img src="docs/screenshots/confirmation.png" width="260" />
  <img src="docs/screenshots/my-bookings.png" width="260" />
  <img src="docs/screenshots/search.png" width="260" />
</p>
-->

## What the app does

### Browsing

**Watch** is the home tab: an infinite-scrolling list of upcoming releases
(`GET /movie/upcoming`) with pull-to-refresh. Tapping a card opens **Movie
Detail** (`GET /movie/{id}` + `/images`), a backdrop hero that prefers the
movie's own logo artwork over plain text, with genres, overview, and two
actions — *Get Tickets* and *Watch Trailer*.

**Trailer** plays full-screen (`GET /movie/{id}/videos`). TMDb's video lists are
inconsistent, so the app prefers an official YouTube trailer, then any trailer,
then a teaser. It autoplays, rotates, and closes itself when the video ends.

**Search** has the three states from the design: a category grid while idle
(each genre borrows a popular movie's backdrop via `GET /discover/movie`, since
TMDb genres carry no artwork), "Top Results" while typing — debounced 400 ms,
minimum two characters — and "N Results Found" once submitted. The ✕ clears a
typed query first, and leaves search on an empty field.

### Booking

Three steps, all reachable from *Get Tickets*:

1. **Showtime** — a rolling date strip built from *today* forward with moment,
   so a past date can never be selected, plus showtime cards with hall previews.
2. **Seat map** — the hall with aisles, row numbers, zoom controls and a legend.
   Picking a seat pops it; the selection bar shows chips and a live total.
   **Seats already booked on this device are greyed out**, scoped to that exact
   screening — the same seat is still free at another time.
3. **Confirmation** — an animated success screen: the badge springs in, the
   checkmark pops, rings pulse outward, then the ticket and actions stagger up.
   It shows the movie, showing, seats, booking reference and total paid.

Bookings are written to **AsyncStorage** before the confirmation screen opens,
so the ticket survives even if the app dies mid-flow. The **More** tab lists
every stored booking — newest first, with a relative "booked 2 hours ago"
timestamp — and each can be cancelled, which frees its seats again.

### When TMDb is unavailable

Rather than collapsing into an error screen, the app falls back to a bundled
catalogue of twelve movies with real TMDb artwork paths. It kicks in when the
API key is missing or still the placeholder (no request is made at all), or
when a live request fails — offline, timeout, or an outage. Set
`USE_STATIC_FALLBACK: false` in [src/config/env.ts](src/config/env.ts) to
surface real API errors instead.

### Elsewhere

Dashboard and Media Library are outside this assignment's scope. They render a
described "in development" state — what the section will hold, plus a route back
to Watch — rather than a dead end.

## Getting started

### 1. TMDb API key

A working key ships in [src/config/env.ts](src/config/env.ts). To use your own,
get a free **v3** key from
[TMDb](https://developer.themoviedb.org/docs/getting-started) and set it:

```ts
export const ENV = {
  TMDB_API_KEY: 'your_key_here',
  ...
};
```

It must be the v3 API key, not the v4 read-access token — the client sends it as
an `api_key` query parameter.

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

Signing is only needed for a physical device; the simulator needs none.

### Checks

```bash
npx tsc --noEmit   # types
npm run lint       # eslint
npm test           # jest
```

### Screenshots

With the app running on a booted simulator:

```bash
./scripts/screenshot.sh watch   # -> docs/screenshots/watch.png
```

## Architecture

Feature-modular. Each module owns its API calls, hooks, components and screens,
so a feature can be added or removed without touching the others. No file
exceeds 300 lines.

```
src/
├── app/                    App root, providers, error boundary
├── config/                 env.ts — API key, base URLs, timeouts, fallback flag
├── navigation/             RootNavigator, TabNavigator, route types
├── services/api/           axios client, error normalizer, QueryClient
├── shared/                 Cross-feature building blocks
│   ├── components/         AppText, Button, Chip, Loader, ErrorState,
│   │                       EmptyState, PosterImage, SearchBar, Screen
│   ├── hooks/              useDebouncedValue
│   └── utils/              date, image URL helpers
├── theme/                  colors, spacing, radius, typography tokens
└── modules/
    ├── movies/             api/ (incl. staticData) hooks/ components/ screens/
    ├── trailer/            screens/TrailerScreen.tsx
    └── booking/            data/ hooks/ storage/ components/ screens/
```

### Key decisions

- **TanStack Query** for all state that lives outside React — TMDb responses and
  AsyncStorage alike — so caching, retries, pagination and loading/error states
  come free and screens stay presentational. 4xx responses are never retried
  ([queryClient.ts](src/services/api/queryClient.ts)).
- **One axios instance** injects `api_key` on every request, so no feature module
  deals with auth. Failures normalize into a typed `ApiError` with a
  user-readable message.
- **Static fallback lives at the API boundary**
  ([moviesApi.ts](src/modules/movies/api/moviesApi.ts)), so no hook or screen
  knows whether data came from TMDb or the bundle.
- **Bookings persist before navigation**, not after, and the list is re-read
  from storage rather than trusted from memory on every write
  ([bookingsStorage.ts](src/modules/booking/storage/bookingsStorage.ts)).
- **moment** for dates: it parses `YYYY-MM-DD` in local time (`Date` treats it as
  UTC and can shift a day) and needs no Intl data, which older Android JSC
  builds ship without.
- **Animations use RN's `Animated` with the native driver** — no extra
  dependency for the confirmation sequence or the seat pop.
- **Path aliases** (`@modules`, `@shared`, `@theme`, …) in both `babel.config.js`
  and `tsconfig.json` — no `../../../` imports.
- **Design tokens** in `src/theme` rather than inline hex. **Poppins** ships in
  `src/assets/fonts`, linked via `react-native.config.js`; type styles reference
  `fontFamily`, never `fontWeight`, since RN needs the concrete family name.

### Tests

Jest covers the pure logic: seat-layout generation and determinism, the rolling
show dates, date/image utils, and the bookings store round-trip — including
removal, ordering and tolerance of corrupt storage.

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

React Native 0.83 is used rather than 0.81 because 0.81's bundled `fmt` library
fails to compile against Xcode 26's Clang (`call to consteval function ... is not
a constant expression`).

### Notes

- The Figma file is not readable by this account (the MCP integration needs
  *edit* access), so the UI was built from exported screenshots of the design.
- Checkout/payment is mocked — no payment provider is integrated; the
  confirmation represents a completed purchase locally.
# MovieApp
