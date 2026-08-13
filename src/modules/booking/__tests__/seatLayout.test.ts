import {
  buildSeatLayout,
  REGULAR_PRICE,
  SEATS_PER_ROW,
  VIP_PRICE,
} from '../data/seatLayout';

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
