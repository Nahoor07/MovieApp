import React, {useCallback, useMemo, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {NativeStackNavigationProp, NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppText, Button, Screen} from '@shared/components';
import {formatReleaseLine} from '@shared/utils/date';
import {spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';
import {ScreenHeader} from '@modules/movies/components/ScreenHeader';
import {DateStrip} from '../components/DateStrip';
import {ShowtimeCard} from '../components/ShowtimeCard';
import {buildShowDates, SHOWTIMES} from '../data/seatLayout';

type Props = NativeStackScreenProps<RootStackParamList, 'Showtime'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

/** Step 1 of booking: pick a date and a showtime. */
export const ShowtimeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {params} = useRoute<Props['route']>();

  // Built once per visit so the strip always starts on today's date.
  const showDates = useMemo(() => buildShowDates(), []);
  const [dateId, setDateId] = useState(showDates[0].id);
  const [showtimeId, setShowtimeId] = useState(SHOWTIMES[0].id);

  const goToSeats = useCallback(() => {
    const date = showDates.find(d => d.id === dateId) ?? showDates[0];
    const showtime = SHOWTIMES.find(s => s.id === showtimeId) ?? SHOWTIMES[0];

    navigation.navigate('SeatMapping', {
      title: params.title,
      isoDate: date.isoDate,
      time: showtime.time,
      hall: showtime.hall,
    });
  }, [navigation, params.title, showDates, dateId, showtimeId]);

  return (
    <Screen>
      <ScreenHeader
        title={params.title}
        subtitle={formatReleaseLine(params.releaseDate)}
        onBack={navigation.goBack}
        centered
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <AppText variant="title" style={styles.sectionTitle}>
          Date
        </AppText>
        <DateStrip dates={showDates} selectedId={dateId} onSelect={setDateId} />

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
      </ScrollView>

      <View style={styles.footer}>
        <Button label="Select Seats" onPress={goToSeats} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {paddingHorizontal: spacing.xl, paddingTop: spacing.xxl},
  showtimes: {paddingHorizontal: spacing.xl, paddingTop: spacing.md},
  footer: {paddingHorizontal: spacing.xl, paddingBottom: spacing.xl},
});
