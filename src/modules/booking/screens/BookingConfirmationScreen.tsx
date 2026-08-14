import React, {useCallback, useEffect, useRef} from 'react';
import {Animated, Easing, ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {AppText, Button, Screen} from '@shared/components';
import {formatLongDate} from '@shared/utils/date';
import {colors, radius, spacing} from '@theme';
import type {RootStackParamList} from '@navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'BookingConfirmation'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

const seatLabel = (seat: {row: number; column: number}) =>
  `${seat.column} / ${seat.row} row`;

/**
 * Step 3 of booking: an animated confirmation of the (mock) purchase.
 * The badge springs in, two rings pulse out of it, then the ticket and the
 * actions stagger up behind it.
 */
export const BookingConfirmationScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {params} = useRoute<Props['route']>();
  const {
    movieTitle,
    isoDate,
    time,
    hall,
    seats,
    total,
    reference,
  } = params.booking;

  const badge = useRef(new Animated.Value(0)).current;
  const check = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const ticket = useRef(new Animated.Value(0)).current;
  const actions = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(badge, {
        toValue: 1,
        friction: 5,
        tension: 90,
        useNativeDriver: true,
      }),
      Animated.spring(check, {
        toValue: 1,
        friction: 4,
        tension: 120,
        useNativeDriver: true,
      }),
      Animated.stagger(120, [
        Animated.timing(ticket, {
          toValue: 1,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(actions, {
          toValue: 1,
          duration: 320,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Rings keep breathing while the screen is open.
    const rings = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1800,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    );
    rings.start();

    return () => rings.stop();
  }, [badge, check, pulse, ticket, actions]);

  const done = useCallback(() => navigation.popToTop(), [navigation]);

  const ringStyle = (delay: number) => ({
    transform: [
      {
        scale: pulse.interpolate({
          inputRange: [0, delay, 1],
          outputRange: [1, 1, 2.2],
          extrapolate: 'clamp' as const,
        }),
      },
    ],
    opacity: pulse.interpolate({
      inputRange: [0, delay, 1],
      outputRange: [0.35, 0.35, 0],
      extrapolate: 'clamp' as const,
    }),
  });

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.badgeWrap}>
          <Animated.View
            pointerEvents="none"
            style={[styles.ring, ringStyle(0)]}
          />
          <Animated.View
            pointerEvents="none"
            style={[styles.ring, ringStyle(0.35)]}
          />
          <Animated.View
            style={[
              styles.badge,
              {
                opacity: badge,
                transform: [{scale: badge}],
              },
            ]}>
            <Animated.View style={{transform: [{scale: check}], opacity: check}}>
              <Icon name="checkmark" size={44} color={colors.textInverse} />
            </Animated.View>
          </Animated.View>
        </View>

        <Animated.View
          style={{
            opacity: badge,
            transform: [
              {
                translateY: badge.interpolate({
                  inputRange: [0, 1],
                  outputRange: [12, 0],
                }),
              },
            ],
          }}>
          <AppText variant="screenTitle" style={styles.heading}>
            Your seats are booked!
          </AppText>
          <AppText variant="body" style={styles.subheading}>
            {`${seats.length} seat${seats.length > 1 ? 's' : ''} reserved. Show this ticket at the entrance.`}
          </AppText>
        </Animated.View>

        <Animated.View
          style={[
            styles.ticket,
            {
              opacity: ticket,
              transform: [
                {
                  translateY: ticket.interpolate({
                    inputRange: [0, 1],
                    outputRange: [28, 0],
                  }),
                },
              ],
            },
          ]}>
          <AppText variant="cardTitle" numberOfLines={2}>
            {movieTitle}
          </AppText>
          <AppText variant="caption" style={styles.showLine}>
            {`${formatLongDate(isoDate)}   |   ${time} ${hall}`}
          </AppText>

          <View style={styles.dashed} />

          <AppText variant="caption">Seats</AppText>
          <View style={styles.seatRow}>
            {seats.map(seat => (
              <View key={seat.id} style={styles.seatTag}>
                <AppText variant="label">{seatLabel(seat)}</AppText>
              </View>
            ))}
          </View>

          <View style={styles.dashed} />

          <View style={styles.metaRow}>
            <View>
              <AppText variant="caption">Booking reference</AppText>
              <AppText variant="rowTitle" style={styles.metaValue}>
                {reference}
              </AppText>
            </View>
            <View style={styles.metaRight}>
              <AppText variant="caption">Total paid</AppText>
              <AppText variant="rowTitle" style={styles.metaValue}>
                {`$ ${total}`}
              </AppText>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      <Animated.View
        style={[
          styles.footer,
          {
            opacity: actions,
            transform: [
              {
                translateY: actions.interpolate({
                  inputRange: [0, 1],
                  outputRange: [16, 0],
                }),
              },
            ],
          },
        ]}>
        <Button label="Done" onPress={done} />
        <Button
          label="Book more seats"
          variant="outline"
          onPress={navigation.goBack}
          style={styles.secondary}
        />
      </Animated.View>
    </Screen>
  );
};

const BADGE_SIZE = 96;

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xl,
    alignItems: 'center',
  },
  badgeWrap: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  ring: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BADGE_SIZE / 2,
    backgroundColor: colors.primary,
  },
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {textAlign: 'center'},
  subheading: {
    textAlign: 'center',
    marginTop: spacing.sm,
    color: colors.textMuted,
  },
  ticket: {
    alignSelf: 'stretch',
    marginTop: spacing.xxl,
    padding: spacing.xl,
    borderRadius: radius.md,
    backgroundColor: colors.headerBackground,
  },
  showLine: {marginTop: spacing.xs, color: colors.primary},
  dashed: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    marginVertical: spacing.lg,
  },
  seatRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.sm},
  seatTag: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  metaRow: {flexDirection: 'row', justifyContent: 'space-between'},
  metaRight: {alignItems: 'flex-end'},
  metaValue: {marginTop: 2},
  footer: {paddingHorizontal: spacing.xl, paddingBottom: spacing.xl},
  secondary: {marginTop: spacing.md},
});
