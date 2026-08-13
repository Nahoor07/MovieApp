import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AppText} from '@shared/components';
import {colors, spacing} from '@theme';

type Props = {
  title: string;
  onBack?: () => void;
  actionIcon?: string;
  onActionPress?: () => void;
  actionLabel?: string;
};

/** Shared header row: optional back arrow, title, optional trailing action. */
export const ScreenHeader: React.FC<Props> = ({
  title,
  onBack,
  actionIcon,
  onActionPress,
  actionLabel,
}) => (
  <View style={styles.container}>
    <View style={styles.left}>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          onPress={onBack}
          style={styles.back}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
      ) : null}
      <AppText variant="screenTitle">{title}</AppText>
    </View>

    {actionIcon && onActionPress ? (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={actionLabel ?? 'Header action'}
        hitSlop={12}
        onPress={onActionPress}>
        <Icon name={actionIcon} size={22} color={colors.textPrimary} />
      </Pressable>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  left: {flexDirection: 'row', alignItems: 'center'},
  back: {marginRight: spacing.sm},
});
