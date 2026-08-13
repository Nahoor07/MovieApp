import React from 'react';
import {StyleSheet, View} from 'react-native';
import {colors, spacing} from '@theme';
import {AppText} from './AppText';
import {Screen} from './Screen';

type Props = {title: string};

/**
 * Tabs that are out of scope for this assignment still need a destination,
 * so they render a labelled placeholder instead of an empty screen.
 */
export const PlaceholderScreen: React.FC<Props> = ({title}) => (
  <Screen>
    <View style={styles.header}>
      <AppText variant="screenTitle">{title}</AppText>
    </View>
    <View style={styles.body}>
      <AppText variant="caption">Coming soon</AppText>
    </View>
  </Screen>
);

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  body: {flex: 1, alignItems: 'center', justifyContent: 'center'},
});
