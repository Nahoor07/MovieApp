import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '@theme';
import {AppText} from './AppText';

type Props = {icon?: string; title: string; message?: string};

export const EmptyState: React.FC<Props> = ({
  icon = 'film-outline',
  title,
  message,
}) => (
  <View style={styles.container}>
    <Icon name={icon} size={44} color={colors.border} />
    <AppText variant="sectionTitle" style={styles.title}>
      {title}
    </AppText>
    {message ? (
      <AppText variant="caption" style={styles.message}>
        {message}
      </AppText>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {alignItems: 'center', justifyContent: 'center', padding: spacing.xxl},
  title: {marginTop: spacing.md},
  message: {marginTop: spacing.xs, textAlign: 'center'},
});
