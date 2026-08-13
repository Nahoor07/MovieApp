import React, {useCallback, useState} from 'react';
import {Alert, ScrollView, StyleSheet, View, useWindowDimensions} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppText, Screen} from '@shared/components';
import {formatLongDate} from '@shared/utils/date';
import {colors, spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';
import {ScreenHeader} from '@modules/movies/components/ScreenHeader';
import {DateStrip} from '../components/DateStrip';
import {ScreenIndicator} from '../components/ScreenIndicator';
import {SeatGrid} from '../components/SeatGrid';
import {SeatLegend} from '../components/SeatLegend';
import {SelectionBar} from '../components/SelectionBar';
import {ShowtimeCard} from '../components/ShowtimeCard';
import {SEAT_COLUMNS, SHOW_DATES, SHOWTIMES} from '../data/seatLayout';
import {useSeatSelection} from '../hooks/useSeatSelection';

type Props = NativeStackScreenProps<RootStackParamList, 'SeatMapping'>;

/** Seat mapping is intentionally UI-only: no booking API is called. */
export const SeatMappingScreen: React.FC = () => {
  const navigation = useNavigation();
  const {params} = useRoute<Props['route']>();
  const {width} = useWindowDimensions();

  const [dateId, setDateId] = useState(SHOW_DATES[0].id);
  const [showtimeId, setShowtimeId] = useState(SHOWTIMES[0].id);
  const selection = useSeatSelection();

  // Fit all columns on screen, leaving room for the row label and padding.
  const seatSize = Math.floor((width - spacing.xl * 2 - 40) / (SEAT_COLUMNS + 1)) - 6;

  const onSubmit = useCallback(() => {
    Alert.alert(
      'Seats selected',
      `${selection.selectedSeats.length} seat(s) · $${selection.total}\n\nCheckout is out of scope for this assignment.`,
    );
  }, [selection.selectedSeats.length, selection.total]);

  const releaseLine = formatLongDate(params.releaseDate);

  return (
    <Screen>
      <ScreenHeader title={params.title} onBack={navigation.goBack} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {releaseLine ? (
          <AppText variant="caption" style={styles.subtitle}>
            {`In Theaters ${releaseLine}`}
          </AppText>
        ) : null}

        <AppText variant="sectionTitle" style={styles.sectionTitle}>
          Date
        </AppText>
        <DateStrip
          dates={SHOW_DATES}
          selectedId={dateId}
          onSelect={setDateId}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.showtimes}>
          {SHOWTIMES.map(showtime => (
            <ShowtimeCard
              key={showtime.id}
              showtime={showtime}
              selected={showtime.id === showtimeId}
              onPress={setShowtimeId}
            />
          ))}
        </ScrollView>

        <View style={styles.hall}>
          <ScreenIndicator />
          <SeatGrid
            seats={selection.seats}
            selectedIds={selection.selectedIds}
            onToggle={selection.toggleSeat}
            seatSize={seatSize}
          />
          <SeatLegend />
        </View>
      </ScrollView>

      <SelectionBar
        selectedSeats={selection.selectedSeats}
        total={selection.total}
        onRemoveLast={selection.removeLast}
        onSubmit={onSubmit}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  subtitle: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    color: colors.primary,
  },
  sectionTitle: {paddingHorizontal: spacing.xl, paddingTop: spacing.lg},
  showtimes: {paddingHorizontal: spacing.xl, paddingBottom: spacing.md},
  hall: {paddingBottom: spacing.xl},
});
