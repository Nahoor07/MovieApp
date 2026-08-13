import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppText} from '@shared/components';
import {colors, spacing} from '@theme';

/**
 * The curved "SCREEN" marker above the seat map.
 * The arc is a very large circle clipped to a short window, which reads as a
 * gentle curve rather than the flat line a small border-radius would give.
 */
export const ScreenIndicator: React.FC = () => (
  <View style={styles.container}>
    <View style={styles.clip}>
      <View style={styles.arc} />
    </View>
    <AppText variant="caption" style={styles.label}>
      SCREEN
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  container: {alignItems: 'center', paddingTop: spacing.xl, paddingBottom: spacing.md},
  clip: {height: 30, width: '88%', overflow: 'hidden'},
  arc: {
    // A wide, shallow ellipse: rx = half the width, ry = this height.
    width: '100%',
    height: 56,
    alignSelf: 'center',
    borderTopWidth: 2,
    borderColor: colors.primary,
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
  },
  label: {letterSpacing: 3, fontSize: 10, marginTop: 2},
});
