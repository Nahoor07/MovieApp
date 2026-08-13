import React from 'react';
import {StyleProp, Text, TextProps, TextStyle} from 'react-native';
import {typography} from '@theme';

type Variant = keyof typeof typography;

type Props = TextProps & {
  variant?: Variant;
  color?: string;
  style?: StyleProp<TextStyle>;
};

/** Single text primitive so type styles stay consistent across screens. */
export const AppText: React.FC<Props> = ({
  variant = 'body',
  color,
  style,
  children,
  ...rest
}) => (
  <Text {...rest} style={[typography[variant], color ? {color} : null, style]}>
    {children}
  </Text>
);
