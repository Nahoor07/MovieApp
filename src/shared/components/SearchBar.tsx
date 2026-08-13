import React from 'react';
import {Pressable, StyleSheet, TextInput, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, radius, spacing} from '@theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onCancel?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
};

export const SearchBar: React.FC<Props> = ({
  value,
  onChangeText,
  onCancel,
  placeholder = 'TV shows, movies and more',
  autoFocus = false,
}) => (
  <View style={styles.container}>
    <Icon name="search" size={18} color={colors.textPrimary} />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      style={styles.input}
      autoFocus={autoFocus}
      autoCorrect={false}
      returnKeyType="search"
      accessibilityLabel="Search movies"
    />
    {value.length > 0 ? (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Clear search"
        onPress={() => {
          onChangeText('');
          onCancel?.();
        }}
        hitSlop={8}>
        <Icon name="close-circle" size={18} color={colors.textMuted} />
      </Pressable>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    height: 44,
  },
  input: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 14,
    color: colors.textPrimary,
    padding: 0,
  },
});
