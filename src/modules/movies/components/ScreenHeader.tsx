import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AppText} from '@shared/components';
import {colors, spacing} from '@theme';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  actionIcon?: string;
  onActionPress?: () => void;
  actionLabel?: string;
  /** Centred title (detail/booking) vs. large left title (Watch). */
  centered?: boolean;
};

/** Shared white header: optional back arrow, title, optional trailing action. */
export const ScreenHeader: React.FC<Props> = ({
  title,
  subtitle,
  onBack,
  actionIcon,
  onActionPress,
  actionLabel,
  centered = false,
}) => (
  <View style={styles.container}>
    <View style={styles.row}>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          onPress={onBack}
          style={styles.back}>
          <Icon name="chevron-back" size={26} color={colors.textPrimary} />
        </Pressable>
      ) : null}

      <View style={centered ? styles.centerTitle : styles.leftTitle}>
        <AppText variant={centered ? 'headerTitle' : 'screenTitle'} numberOfLines={1}>
          {title}
        </AppText>
      </View>

      {actionIcon && onActionPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel ?? 'Header action'}
          hitSlop={12}
          onPress={onActionPress}>
          <Icon name="search" size={22} color={colors.textPrimary} />
        </Pressable>
      ) : (
        // Keeps a centred title optically centred against the back arrow.
        centered && onBack && <View style={styles.spacer} />
      )}
    </View>

    {subtitle ? (
      <AppText variant="caption" color={colors.primary} style={styles.subtitle}>
        {subtitle}
      </AppText>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.headerBackground,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  row: {flexDirection: 'row', alignItems: 'center'},
  back: {marginRight: spacing.sm},
  leftTitle: {flex: 1},
  centerTitle: {flex: 1, alignItems: 'center'},
  spacer: {width: 26},
  subtitle: {textAlign: 'center', marginTop: spacing.xs},
});
