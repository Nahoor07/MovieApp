import type {Seat, ShowDate, Showtime} from '../types';

export const REGULAR_PRICE = 50;
export const VIP_PRICE = 150;

const ROWS = 10;
const COLUMNS = 12;
/** Fixed so the mock hall looks identical on every render (UI-only screen). */
const UNAVAILABLE_SEATS = new Set([
  '2-3', '2-4', '3-7', '4-1', '4-2', '5-5', '5-6', '6-9',
  '7-2', '7-11', '8-4', '8-5', '9-8', '10-6', '10-7',
]);
const VIP_ROWS = new Set([6, 7, 8]);

export const buildSeatLayout = (): Seat[] => {
  const seats: Seat[] = [];

  for (let row = 1; row <= ROWS; row++) {
    for (let column = 1; column <= COLUMNS; column++) {
      const id = `${row}-${column}`;
      const isVip = VIP_ROWS.has(row);

      seats.push({
        id,
        row,
        column,
        status: UNAVAILABLE_SEATS.has(id)
          ? 'unavailable'
          : isVip
          ? 'vip'
          : 'regular',
        price: isVip ? VIP_PRICE : REGULAR_PRICE,
      });
    }
  }

  return seats;
};

export const SEAT_COLUMNS = COLUMNS;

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
