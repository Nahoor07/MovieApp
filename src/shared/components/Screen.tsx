import React from 'react';
import {StatusBar, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {Edge, SafeAreaView} from 'react-native-safe-area-context';
import {colors} from '@theme';

type Props = {
  children: React.ReactNode;
  edges?: readonly Edge[];
  /** Colour behind the status bar / safe area (white where a header sits). */
  safeAreaColor?: string;
  backgroundColor?: string;
  statusBarStyle?: 'dark-content' | 'light-content';
  style?: StyleProp<ViewStyle>;
};

/** Screen shell: safe-area padding + status bar handling in one place. */
export const Screen: React.FC<Props> = ({
  children,
  edges = ['top'],
  safeAreaColor = colors.headerBackground,
  backgroundColor = colors.background,
  statusBarStyle = 'dark-content',
  style,
}) => (
  <SafeAreaView edges={edges} style={[styles.flex, {backgroundColor: safeAreaColor}]}>
    <StatusBar barStyle={statusBarStyle} backgroundColor={safeAreaColor} />
    <View style={[styles.flex, {backgroundColor}, style]}>{children}</View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  flex: {flex: 1},
});
