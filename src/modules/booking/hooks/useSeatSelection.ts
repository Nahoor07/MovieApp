import {useCallback, useMemo, useState} from 'react';
import {buildSeatLayout} from '../data/seatLayout';
import type {Seat} from '../types';

const MAX_SEATS = 8;

/** Local-only seat selection state for the UI mock. */
export const useSeatSelection = () => {
  const seats = useMemo(buildSeatLayout, []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSeat = useCallback((seat: Seat) => {
    if (seat.status === 'unavailable') {
      return;
    }
    setSelectedIds(current => {
      if (current.includes(seat.id)) {
        return current.filter(id => id !== seat.id);
      }
      return current.length >= MAX_SEATS ? current : [...current, seat.id];
    });
  }, []);

  const removeLast = useCallback(
    () => setSelectedIds(current => current.slice(0, -1)),
    [],
  );

  const clear = useCallback(() => setSelectedIds([]), []);

  const selectedSeats = useMemo(
    () => seats.filter(seat => selectedIds.includes(seat.id)),
    [seats, selectedIds],
  );

  const total = useMemo(
    () => selectedSeats.reduce((sum, seat) => sum + seat.price, 0),
    [selectedSeats],
  );

  return {
    seats,
    selectedIds: useMemo(() => new Set(selectedIds), [selectedIds]),
    selectedSeats,
    total,
    toggleSeat,
    removeLast,
    clear,
    maxSeats: MAX_SEATS,
  };
};
