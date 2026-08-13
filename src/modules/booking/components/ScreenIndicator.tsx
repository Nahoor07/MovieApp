import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {colors, spacing} from '@theme';

/** The curved "SCREEN" marker above the seat map. */
export const ScreenIndicator: React.FC = () => (
  <View style={styles.container}>
    <View style={styles.curve} />
    <AppText variant="caption" style={styles.label}>
      SCREEN
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  container: {alignItems: 'center', paddingVertical: spacing.lg},
  curve: {
    width: '70%',
    height: 30,
    borderTopWidth: 3,
    borderColor: colors.primary,
    borderTopLeftRadius: 120,
    borderTopRightRadius: 120,
    opacity: 0.7,
  },
  label: {letterSpacing: 2, marginTop: spacing.xs},
});
