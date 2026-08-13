import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AppText, Button} from '@shared/components';
import {colors, radius, spacing} from '@theme';
import type {Seat} from '../types';

type Props = {
  selectedSeats: Seat[];
  total: number;
  onRemoveLast: () => void;
  onSubmit: () => void;
};

export const SelectionBar: React.FC<Props> = ({
  selectedSeats,
  total,
  onRemoveLast,
  onSubmit,
}) => (
  <View style={styles.container}>
    <View style={styles.tagRow}>
      {selectedSeats.length > 0 ? (
        <View style={styles.tag}>
          <AppText variant="caption" color={colors.textPrimary}>
            {`${selectedSeats.length} seat${selectedSeats.length === 1 ? '' : 's'}`}
          </AppText>
          <Icon
            name="close"
            size={14}
            color={colors.textPrimary}
            style={styles.tagIcon}
            onPress={onRemoveLast}
          />
        </View>
      ) : (
        <AppText variant="caption">No seats selected</AppText>
      )}
    </View>

    <View style={styles.actionRow}>
      <View style={styles.priceBlock}>
        <AppText variant="caption">Total Price</AppText>
        <AppText variant="sectionTitle">{`$ ${total}`}</AppText>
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
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  tagRow: {flexDirection: 'row', alignItems: 'center', minHeight: 28},
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  tagIcon: {marginLeft: spacing.sm},
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  priceBlock: {marginRight: spacing.lg},
  button: {flex: 1},
});
