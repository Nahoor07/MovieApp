import React from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AppText, Button} from '@shared/components';
import {colors, radius, spacing} from '@theme';
import type {Seat} from '../types';

type Props = {
  selectedSeats: Seat[];
  total: number;
  onRemove: (seat: Seat) => void;
  onSubmit: () => void;
};

export const SelectionBar: React.FC<Props> = ({
  selectedSeats,
  total,
  onRemove,
  onSubmit,
}) => (
  <View style={styles.container}>
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.tagRow}>
      {selectedSeats.length > 0 ? (
        selectedSeats.map(seat => (
          <View key={seat.id} style={styles.tag}>
            <AppText variant="label">{seat.column}</AppText>
            <AppText variant="caption" style={styles.tagRowLabel}>
              {`/ ${seat.row} row`}
            </AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove seat ${seat.column} row ${seat.row}`}
              hitSlop={8}
              onPress={() => onRemove(seat)}>
              <Icon name="close" size={14} color={colors.textPrimary} />
            </Pressable>
          </View>
        ))
      ) : (
        <AppText variant="caption">Tap a seat to select it</AppText>
      )}
    </ScrollView>

    <View style={styles.actionRow}>
      <View style={styles.priceBlock}>
        <AppText variant="caption">Total Price</AppText>
        <AppText variant="rowTitle" style={styles.price}>
          {`$ ${total}`}
        </AppText>
      </View>
      <Button
        label="Proceed to pay"
        onPress={onSubmit}
        disabled={selectedSeats.length === 0}
        style={styles.button}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    backgroundColor: colors.headerBackground,
  },
  tagRow: {alignItems: 'center', minHeight: 36},
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
  },
  tagRowLabel: {marginHorizontal: spacing.xs},
  actionRow: {flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg},
  priceBlock: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginRight: spacing.md,
  },
  price: {marginTop: 2},
  button: {flex: 1},
});
