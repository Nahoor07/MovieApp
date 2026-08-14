import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  clearBookings,
  createBooking,
  readBookings,
  removeBooking,
  saveBooking,
} from '../storage/bookingsStorage';
import type {Seat} from '../types';

// Minimal in-memory stand-in; async-storage v3 ships no jest mock.
jest.mock('@react-native-async-storage/async-storage', () => {
  const store = new Map<string, string>();
  return {
    getItem: jest.fn(async (key: string) => store.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      store.set(key, value);
    }),
    removeItem: jest.fn(async (key: string) => {
      store.delete(key);
    }),
  };
});

const seat = (id: string, price = 50): Seat => ({
  id,
  row: 1,
  column: Number(id),
  status: 'regular',
  price,
});

const newBooking = (title: string) =>
  createBooking({
    movieTitle: title,
    isoDate: '2026-08-14',
    time: '12:30',
    hall: 'Cinetech + Hall 1',
    seats: [seat('1'), seat('2')],
    total: 100,
  });

describe('bookings storage', () => {
  beforeEach(async () => {
    await clearBookings();
  });

  it('starts empty', async () => {
    expect(await readBookings()).toEqual([]);
  });

  it('persists a booking and reads it back', async () => {
    const booking = newBooking('Dune');
    await saveBooking(booking);

    const stored = await readBookings();
    expect(stored).toHaveLength(1);
    expect(stored[0].movieTitle).toBe('Dune');
    expect(stored[0].seats).toHaveLength(2);
    expect(stored[0].reference).toMatch(/^TT-0814-02\d{3}$/);
  });

  it('keeps multiple bookings, newest first', async () => {
    // id is derived from createdAt, so override both to keep them distinct.
    await saveBooking({
      ...newBooking('Older'),
      id: 'older',
      createdAt: '2026-08-01T10:00:00Z',
    });
    await saveBooking({
      ...newBooking('Newer'),
      id: 'newer',
      createdAt: '2026-08-13T10:00:00Z',
    });

    expect((await readBookings()).map(b => b.movieTitle)).toEqual([
      'Newer',
      'Older',
    ]);
  });

  it('removes a booking by id', async () => {
    const booking = newBooking('Encanto');
    await saveBooking(booking);
    await removeBooking(booking.id);

    expect(await readBookings()).toEqual([]);
  });

  it('ignores corrupt storage instead of throwing', async () => {
    await AsyncStorage.setItem('@movieapp/bookings', 'not json');
    expect(await readBookings()).toEqual([]);
  });
});
