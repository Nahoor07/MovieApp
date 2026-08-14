import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, radius, spacing} from '@theme';
import {AppText} from './AppText';

/** `outlineInverse` keeps white content for outlined buttons over artwork. */
type Variant = 'primary' | 'outline' | 'outlineInverse';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export const Button: React.FC<Props> = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  style,
  testID,
}) => {
  const isOutline = variant !== 'primary';
  // Outlined buttons sit on the light canvas, so their content takes the brand
  // colour; only the inverse variant stays white for dark artwork behind it.
  const contentColor =
    variant === 'outline' ? colors.primary : colors.textInverse;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{disabled: isDisabled, busy: loading}}
      disabled={isDisabled}
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        isOutline ? styles.outline : styles.primary,
        pressed && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={contentColor} />
      ) : (
        <View style={styles.content}>
          {icon ? (
            <Icon
              name={icon}
              size={16}
              color={contentColor}
              style={styles.icon}
            />
          ) : null}
          <AppText variant="button" color={contentColor}>
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 50,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  primary: {backgroundColor: colors.primary},
  outline: {borderWidth: 1, borderColor: colors.primary},
  pressed: {opacity: 0.8},
  disabled: {opacity: 0.5},
  content: {flexDirection: 'row', alignItems: 'center'},
  icon: {marginRight: spacing.sm},
});
