import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '@theme';
import {AppText} from './AppText';
import {Button} from './Button';

type Props = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

export const ErrorState: React.FC<Props> = ({
  title = 'Something went wrong',
  message,
  onRetry,
}) => (
  <View style={styles.container}>
    <Icon name="alert-circle-outline" size={48} color={colors.textMuted} />
    <AppText variant="sectionTitle" style={styles.title}>
      {title}
    </AppText>
    {message ? (
      <AppText variant="caption" style={styles.message}>
        {message}
      </AppText>
    ) : null}
    {onRetry ? (
      <Button label="Try again" onPress={onRetry} style={styles.button} />
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  title: {marginTop: spacing.md},
  message: {marginTop: spacing.sm, textAlign: 'center'},
  button: {marginTop: spacing.xl, minWidth: 160},
});
