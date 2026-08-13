import React, {useCallback, useState} from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Screen} from '@shared/components';
import {formatLongDate} from '@shared/utils/date';
import {spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';
import {ScreenHeader} from '@modules/movies/components/ScreenHeader';
import {ScreenIndicator} from '../components/ScreenIndicator';
import {SeatGrid} from '../components/SeatGrid';
import {SeatLegend} from '../components/SeatLegend';
import {SelectionBar} from '../components/SelectionBar';
import {ZoomControls} from '../components/ZoomControls';
import {useSeatSelection} from '../hooks/useSeatSelection';

type Props = NativeStackScreenProps<RootStackParamList, 'SeatMapping'>;

const SEAT_SIZES = [8, 11, 14, 18];
const DEFAULT_ZOOM = 1;

/** Step 2 of booking. UI only — no booking request is made. */
export const SeatMappingScreen: React.FC = () => {
  const navigation = useNavigation();
  const {params} = useRoute<Props['route']>();
  const selection = useSeatSelection();
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);

  const onSubmit = useCallback(() => {
    Alert.alert(
      'Seats selected',
      `${selection.selectedSeats.length} seat(s) · $${selection.total}\n\nCheckout is out of scope for this assignment.`,
    );
  }, [selection.selectedSeats.length, selection.total]);

  const subtitle = [formatLongDate(params.isoDate), `${params.time} ${params.hall}`]
    .filter(Boolean)
    .join('   |   ');

  return (
    <Screen>
      <ScreenHeader
        title={params.title}
        subtitle={subtitle}
        onBack={navigation.goBack}
        centered
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <ScreenIndicator />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator
          contentContainerStyle={styles.hall}>
          <SeatGrid
            seats={selection.seats}
            selectedIds={selection.selectedIds}
            onToggle={selection.toggleSeat}
            seatSize={SEAT_SIZES[zoom]}
          />
        </ScrollView>

        <ZoomControls
          onZoomIn={() => setZoom(z => Math.min(z + 1, SEAT_SIZES.length - 1))}
          onZoomOut={() => setZoom(z => Math.max(z - 1, 0))}
          canZoomIn={zoom < SEAT_SIZES.length - 1}
          canZoomOut={zoom > 0}
        />

        <View style={styles.spacer} />
      </ScrollView>

      <SeatLegend />
      <SelectionBar
        selectedSeats={selection.selectedSeats}
        total={selection.total}
        onRemove={selection.toggleSeat}
        onSubmit={onSubmit}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  hall: {paddingHorizontal: spacing.xl, paddingBottom: spacing.md},
  spacer: {height: spacing.lg},
});
