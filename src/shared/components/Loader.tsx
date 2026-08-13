import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {colors, spacing} from '@theme';
import {AppText} from './AppText';

type Props = {message?: string; fullscreen?: boolean};

export const Loader: React.FC<Props> = ({message, fullscreen = true}) => (
  <View style={[styles.container, fullscreen && styles.fullscreen]}>
    <ActivityIndicator size="large" color={colors.primary} />
    {message ? (
      <AppText variant="caption" style={styles.message}>
        {message}
      </AppText>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {alignItems: 'center', justifyContent: 'center', padding: spacing.xl},
  fullscreen: {flex: 1},
  message: {marginTop: spacing.md},
});
