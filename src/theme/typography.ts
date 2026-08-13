import {TextStyle} from 'react-native';
import {colors} from './colors';

/** Poppins families — RN needs the concrete family name, not fontWeight. */
export const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
} as const;

type Variants =
  | 'screenTitle'
  | 'headerTitle'
  | 'title'
  | 'cardTitle'
  | 'sectionTitle'
  | 'rowTitle'
  | 'body'
  | 'caption'
  | 'label'
  | 'button';

export const typography: Record<Variants, TextStyle> = {
  screenTitle: {fontFamily: fonts.semiBold, fontSize: 24, color: colors.textPrimary},
  headerTitle: {fontFamily: fonts.semiBold, fontSize: 16, color: colors.textPrimary},
  title: {fontFamily: fonts.semiBold, fontSize: 20, color: colors.textPrimary},
  cardTitle: {fontFamily: fonts.semiBold, fontSize: 18, color: colors.textPrimary},
  sectionTitle: {fontFamily: fonts.semiBold, fontSize: 16, color: colors.textPrimary},
  rowTitle: {fontFamily: fonts.semiBold, fontSize: 16, color: colors.textPrimary},
  body: {fontFamily: fonts.regular, fontSize: 13, color: colors.textPrimary},
  caption: {fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted},
  label: {fontFamily: fonts.medium, fontSize: 14, color: colors.textPrimary},
  button: {fontFamily: fonts.semiBold, fontSize: 14, color: colors.textInverse},
};
