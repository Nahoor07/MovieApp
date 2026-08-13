import {TextStyle} from 'react-native';
import {colors} from './colors';

type Variants =
  | 'screenTitle'
  | 'title'
  | 'cardTitle'
  | 'sectionTitle'
  | 'body'
  | 'caption'
  | 'button';

export const typography: Record<Variants, TextStyle> = {
  screenTitle: {fontSize: 24, fontWeight: '600', color: colors.textPrimary},
  title: {fontSize: 20, fontWeight: '600', color: colors.textPrimary},
  cardTitle: {fontSize: 18, fontWeight: '600', color: colors.textPrimary},
  sectionTitle: {fontSize: 16, fontWeight: '600', color: colors.textPrimary},
  body: {fontSize: 14, fontWeight: '400', color: colors.textPrimary},
  caption: {fontSize: 12, fontWeight: '500', color: colors.textMuted},
  button: {fontSize: 14, fontWeight: '600', color: colors.textInverse},
};
