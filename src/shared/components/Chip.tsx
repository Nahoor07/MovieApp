import React from 'react';
import {Pressable, StyleProp, StyleSheet, ViewStyle} from 'react-native';
import {colors, radius, spacing} from '@theme';
import {AppText} from './AppText';

type Props = {
  label: string;
  backgroundColor?: string;
  textColor?: string;
  onPress?: () => void;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const Chip: React.FC<Props> = ({
  label,
  backgroundColor = colors.primary,
  textColor = colors.textInverse,
  onPress,
  selected,
  style,
}) => (
  <Pressable
    disabled={!onPress}
    onPress={onPress}
    accessibilityRole={onPress ? 'button' : undefined}
    accessibilityState={onPress ? {selected: Boolean(selected)} : undefined}
    style={({pressed}) => [
      styles.chip,
      {backgroundColor},
      pressed && styles.pressed,
      style,
    ]}>
    <AppText variant="caption" color={textColor} style={styles.label}>
      {label}
    </AppText>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
  },
  pressed: {opacity: 0.8},
  label: {fontWeight: '600'},
});
