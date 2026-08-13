import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AppText} from '@shared/components';
import {colors, spacing} from '@theme';

type Props = {
  count: number;
  onBack: () => void;
};

/** Header shown once a search is submitted: "N Results Found". */
export const ResultsHeader: React.FC<Props> = ({count, onBack}) => (
  <View style={styles.container}>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Back to search"
      hitSlop={12}
      onPress={onBack}
      style={styles.back}>
      <Icon name="chevron-back" size={26} color={colors.textPrimary} />
    </Pressable>
    <AppText variant="title">{`${count} Results Found`}</AppText>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.headerBackground,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  back: {marginRight: spacing.md},
});
