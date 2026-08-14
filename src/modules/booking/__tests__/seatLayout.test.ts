import moment from 'moment';
import {
  buildSeatLayout,
  buildShowDates,
  REGULAR_PRICE,
  SEATS_PER_ROW,
  SHOW_DATE_COUNT,
  VIP_PRICE,
} from '../data/seatLayout';

describe('show dates', () => {
  const dates = buildShowDates();

  it('starts today and runs forward', () => {
    expect(dates).toHaveLength(SHOW_DATE_COUNT);
    expect(dates[0].isoDate).toBe(moment().format('YYYY-MM-DD'));
    expect(dates[0].label).toBe('Today');
    expect(dates[SHOW_DATE_COUNT - 1].isoDate).toBe(
      moment().add(SHOW_DATE_COUNT - 1, 'days').format('YYYY-MM-DD'),
    );
  });

  it('never offers a past date', () => {
    const today = moment().startOf('day');
    expect(dates.every(d => moment(d.isoDate).isSameOrAfter(today))).toBe(true);
  });
});

describe('seat layout', () => {
  const seats = buildSeatLayout();

  it('builds a full grid', () => {
    expect(seats).toHaveLength(SEATS_PER_ROW * 10);
  });

  it('prices vip and regular seats differently', () => {
    const vip = seats.find(seat => seat.status === 'vip');
    const regular = seats.find(seat => seat.status === 'regular');

    expect(vip?.price).toBe(VIP_PRICE);
    expect(regular?.price).toBe(REGULAR_PRICE);
  });

  it('marks some seats unavailable', () => {
    expect(seats.some(seat => seat.status === 'unavailable')).toBe(true);
  });

  it('is deterministic across builds', () => {
    expect(buildSeatLayout().map(s => s.status)).toEqual(
      seats.map(s => s.status),
    );
  });
});
