import {useCallback, useMemo, useState} from 'react';
import {buildSeatLayout} from '../data/seatLayout';
import type {Seat} from '../types';

const MAX_SEATS = 8;

/**
 * Seat selection state for one showing. Seats already booked on this device
 * are folded into the layout as unavailable, so they cannot be picked twice.
 */
export const useSeatSelection = (takenIds: Set<string> = new Set()) => {
  const seats = useMemo(
    () =>
      buildSeatLayout().map(seat =>
        takenIds.has(seat.id) ? {...seat, status: 'unavailable' as const} : seat,
      ),
    [takenIds],
  );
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

  // Coming back from a confirmed booking, the seats just bought are now taken;
  // drop them from the selection instead of leaving them highlighted.
  const activeIds = useMemo(
    () => selectedIds.filter(id => !takenIds.has(id)),
    [selectedIds, takenIds],
  );

  const selectedSeats = useMemo(
    () => seats.filter(seat => activeIds.includes(seat.id)),
    [seats, activeIds],
  );

  const total = useMemo(
    () => selectedSeats.reduce((sum, seat) => sum + seat.price, 0),
    [selectedSeats],
  );

  return {
    seats,
    selectedIds: useMemo(() => new Set(activeIds), [activeIds]),
    selectedSeats,
    total,
    toggleSeat,
    removeLast,
    clear,
    maxSeats: MAX_SEATS,
  };
};
