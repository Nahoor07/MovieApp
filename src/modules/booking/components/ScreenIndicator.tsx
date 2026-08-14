import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@shared/components';
import { colors, spacing } from '@theme';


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
  container: { alignItems: 'center', paddingTop: spacing.xl, paddingBottom: spacing.md },
  clip: { height: 30, width: '88%', overflow: 'hidden' },
  arc: {
    width: '100%',
    height: 56,
    alignSelf: 'center',
    borderTopWidth: 2,
    borderColor: colors.primary,
    borderTopLeftRadius: 999,
    borderTopRightRadius: 999,
  },
  label: { letterSpacing: 3, fontSize: 10, marginTop: 2 },
});
