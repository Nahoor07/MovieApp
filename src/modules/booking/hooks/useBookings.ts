import {useMemo} from 'react';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {
  readBookings,
  removeBooking,
  saveBooking,
} from '../storage/bookingsStorage';
import type {Booking} from '../types';

export const bookingKeys = {
  all: ['bookings'] as const,
};

/** Every stored booking, newest first. */
export const useBookings = () =>
  useQuery({
    queryKey: bookingKeys.all,
    queryFn: readBookings,
    // Local storage is cheap to read and changes outside this cache.
    staleTime: 0,
  });

type Showing = Pick<Booking, 'movieTitle' | 'isoDate' | 'time' | 'hall'>;

const isSameShowing = (booking: Booking, showing: Showing) =>
  booking.movieTitle === showing.movieTitle &&
  booking.isoDate === showing.isoDate &&
  booking.time === showing.time &&
  booking.hall === showing.hall;

/**
 * Seats already booked for one showing, so the hall map can grey them out.
 * Scoped to the exact screening — the same seat is free at another time.
 */
export const useTakenSeatIds = (showing: Showing): Set<string> => {
  const {data} = useBookings();
  const {movieTitle, isoDate, time, hall} = showing;

  return useMemo(
    () =>
      new Set(
        (data ?? [])
          .filter(booking =>
            isSameShowing(booking, {movieTitle, isoDate, time, hall}),
          )
          .flatMap(booking => booking.seats.map(seat => seat.id)),
      ),
    [data, movieTitle, isoDate, time, hall],
  );
};

export const useSaveBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveBooking,
    onSuccess: bookings => queryClient.setQueryData(bookingKeys.all, bookings),
  });
};

export const useRemoveBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: Booking['id']) => removeBooking(id),
    onSuccess: bookings => queryClient.setQueryData(bookingKeys.all, bookings),
  });
};
