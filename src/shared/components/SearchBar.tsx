import React from 'react';
import {Pressable, StyleSheet, TextInput, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, fonts, radius, spacing} from '@theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  onCancel?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
};

export const SearchBar: React.FC<Props> = ({
  value,
  onChangeText,
  onSubmit,
  onCancel,
  placeholder = 'TV shows, movies and more',
  autoFocus = false,
}) => (
  <View style={styles.container}>
    <Icon name="search" size={20} color={colors.textPrimary} />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      style={styles.input}
      autoFocus={autoFocus}
      autoCorrect={false}
      returnKeyType="search"
      accessibilityLabel="Search movies"
    />
    <Pressable
      accessibilityRole="button"
      // What the button does depends on the field, so the label follows it.
      accessibilityLabel={value ? 'Clear search' : 'Close search'}
      onPress={onCancel}
      hitSlop={10}>
      <Icon name="close" size={20} color={colors.textPrimary} />
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    height: 52,
  },
  input: {
    flex: 1,
    marginLeft: spacing.md,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.textPrimary,
    padding: 0,
  },
});
