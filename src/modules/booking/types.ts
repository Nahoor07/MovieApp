export type SeatStatus = 'regular' | 'vip' | 'unavailable' | 'selected';

export type Seat = {
  id: string;
  row: number;
  column: number;
  status: SeatStatus;
  price: number;
};

/** A confirmed (mock) purchase, persisted to AsyncStorage. */
export type Booking = {
  id: string;
  reference: string;
  movieTitle: string;
  isoDate: string;
  time: string;
  hall: string;
  seats: Seat[];
  total: number;
  /** ISO timestamp of when the booking was made. */
  createdAt: string;
};

export type ShowDate = {
  id: string;
  label: string;
  isoDate: string;
};

export type Showtime = {
  id: string;
  time: string;
  hall: string;
  priceFrom: number;
  bonus: number;
};
