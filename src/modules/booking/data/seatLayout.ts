import moment from 'moment';
import type { Seat, ShowDate, Showtime } from '../types';

export const REGULAR_PRICE = 50;
export const VIP_PRICE = 150;

const ROWS = 10;
export const SEAT_GROUPS = [4, 14, 4];
export const SEATS_PER_ROW = SEAT_GROUPS.reduce((sum, n) => sum + n, 0);
const VIP_ROWS = new Set([10]);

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

export const SHOW_DATE_COUNT = 5;

export const buildShowDates = (count = SHOW_DATE_COUNT): ShowDate[] =>
  Array.from({ length: count }, (_, index) => {
    const day = moment().startOf('day').add(index, 'days');

    return {
      id: day.format('YYYY-MM-DD'),
      label: index === 0 ? 'Today' : day.format('D MMM'),
      isoDate: day.format('YYYY-MM-DD'),
    };
  });

export const SHOWTIMES: Showtime[] = [
  { id: 't1', time: '12:30', hall: 'Cinetech + Hall 1', priceFrom: 50, bonus: 2500 },
  { id: 't2', time: '13:30', hall: 'Cinetech + Hall 2', priceFrom: 75, bonus: 3000 },
  { id: 't3', time: '15:00', hall: 'Cinetech + Hall 1', priceFrom: 60, bonus: 2700 },
];
