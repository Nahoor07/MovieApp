import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import type { Booking, Seat } from '../types';

const STORAGE_KEY = '@movieapp/bookings';

const byNewest = (a: Booking, b: Booking) =>
  moment(b.createdAt).valueOf() - moment(a.createdAt).valueOf();

const isBooking = (value: unknown): value is Booking =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as Booking).id === 'string' &&
  Array.isArray((value as Booking).seats);

export const readBookings = async (): Promise<Booking[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isBooking).sort(byNewest) : [];
  } catch (error) {
    console.warn('[bookings] could not read storage:', error);
    return [];
  }
};

const writeBookings = async (bookings: Booking[]): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};

export const saveBooking = async (booking: Booking): Promise<Booking[]> => {
  const current = await readBookings();
  const next = [booking, ...current.filter(item => item.id !== booking.id)];
  await writeBookings(next);
  return next.sort(byNewest);
};

export const removeBooking = async (id: string): Promise<Booking[]> => {
  const next = (await readBookings()).filter(booking => booking.id !== id);
  await writeBookings(next);
  return next;
};

export const clearBookings = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};

const buildReference = (isoDate: string, seatCount: number): string =>
  `TT-${moment(isoDate).format('MMDD')}-${String(seatCount).padStart(2, '0')}${Math.floor(
    Math.random() * 900 + 100,
  )}`;

type NewBooking = {
  movieTitle: string;
  isoDate: string;
  time: string;
  hall: string;
  seats: Seat[];
  total: number;
};

export const createBooking = (input: NewBooking): Booking => {
  const createdAt = moment().toISOString();

  return {
    ...input,
    id: `${createdAt}-${input.seats.map(seat => seat.id).join('.')}`,
    reference: buildReference(input.isoDate, input.seats.length),
    createdAt,
  };
};
