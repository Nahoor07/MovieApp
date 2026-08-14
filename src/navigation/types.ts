import type {NavigatorScreenParams} from '@react-navigation/native';
import type {Booking} from '@modules/booking/types';

export type TabParamList = {
  Dashboard: undefined;
  Watch: undefined;
  MediaLibrary: undefined;
  More: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  MovieDetail: {movieId: number; title: string};
  Search: undefined;
  Showtime: {movieId: number; title: string; releaseDate?: string};
  SeatMapping: {title: string; isoDate: string; time: string; hall: string};
  BookingConfirmation: {booking: Booking};
  Trailer: {videoKey: string; title: string};
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
