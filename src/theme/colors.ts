export const colors = {
  primary: '#61C3F2',
  background: '#FFFFFF',
  surface: '#F6F6FA',
  textPrimary: '#202C43',
  textInverse: '#FFFFFF',
  textMuted: '#8F8F8F',
  border: '#DBDBDF',
  divider: '#EFEFEF',
  danger: '#E26CA5',
  overlay: 'rgba(0, 0, 0, 0.4)',
  black: '#000000',

  /** Genre pill palette, cycled in order (matches the design). */
  genres: ['#15D2BC', '#E26CA5', '#564CA3', '#CD9D0F'],

  seat: {
    selected: '#CD9D0F',
    unavailable: '#A6AEBD',
    vip: '#564CA3',
    regular: '#A6E3E9',
  },
} as const;

export type AppColors = typeof colors;
