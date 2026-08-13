import type {Seat, ShowDate, Showtime} from '../types';

export const REGULAR_PRICE = 50;
export const VIP_PRICE = 150;

const ROWS = 10;
/** Seat blocks separated by aisles, as in the design's hall map. */
export const SEAT_GROUPS = [4, 14, 4];
export const SEATS_PER_ROW = SEAT_GROUPS.reduce((sum, n) => sum + n, 0);
/** The last row is the VIP block. */
const VIP_ROWS = new Set([10]);

/**
 * Deterministic scatter of unavailable seats — a fixed pseudo-random pattern so
 * the mock hall renders identically on every run.
 */
const isUnavailable = (row: number, column: number): boolean => {
  const hash = (row * 7919 + column * 104729) % 100;
  return hash < 38;
};

export const buildSeatLayout = (): Seat[] => {
  const seats: Seat[] = [];

  for (let row = 1; row <= ROWS; row++) {
    const isVip = VIP_ROWS.has(row);

    for (let column = 1; column <= SEATS_PER_ROW; column++) {
      seats.push({
        id: `${row}-${column}`,
        row,
        column,
        status: isVip
          ? 'vip'
          : isUnavailable(row, column)
          ? 'unavailable'
          : 'regular',
        price: isVip ? VIP_PRICE : REGULAR_PRICE,
      });
    }
  }

  return seats;
};

export const SHOW_DATES: ShowDate[] = [
  {id: 'd1', label: '5 Mar', isoDate: '2021-03-05'},
  {id: 'd2', label: '6 Mar', isoDate: '2021-03-06'},
  {id: 'd3', label: '7 Mar', isoDate: '2021-03-07'},
  {id: 'd4', label: '8 Mar', isoDate: '2021-03-08'},
  {id: 'd5', label: '9 Mar', isoDate: '2021-03-09'},
];

export const SHOWTIMES: Showtime[] = [
  {id: 't1', time: '12:30', hall: 'Cinetech + Hall 1', priceFrom: 50, bonus: 2500},
  {id: 't2', time: '13:30', hall: 'Cinetech + Hall 2', priceFrom: 75, bonus: 3000},
  {id: 't3', time: '15:00', hall: 'Cinetech + Hall 1', priceFrom: 60, bonus: 2700},
];
