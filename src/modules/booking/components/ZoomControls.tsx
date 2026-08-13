import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '@theme';

type Props = {
  onZoomIn: () => void;
  onZoomOut: () => void;
  canZoomIn: boolean;
  canZoomOut: boolean;
};

export const ZoomControls: React.FC<Props> = ({
  onZoomIn,
  onZoomOut,
  canZoomIn,
  canZoomOut,
}) => (
  <View style={styles.container}>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Zoom in"
      disabled={!canZoomIn}
      onPress={onZoomIn}
      style={[styles.button, !canZoomIn && styles.disabled]}>
      <Icon name="add" size={20} color={colors.textPrimary} />
    </Pressable>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Zoom out"
      disabled={!canZoomOut}
      onPress={onZoomOut}
      style={[styles.button, !canZoomOut && styles.disabled]}>
      <Icon name="remove" size={20} color={colors.textPrimary} />
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.headerBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.md,
    shadowColor: colors.black,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
    elevation: 2,
  },
  disabled: {opacity: 0.4},
});
