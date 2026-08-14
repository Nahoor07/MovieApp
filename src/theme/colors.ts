export const colors = {
  primary: '#61C3F2',
  /** 12% primary over the canvas — badges and soft fills. */
  primarySoft: '#E4F3FC',
  /** App canvas behind content; headers stay white. */
  background: '#F6F6FA',
  headerBackground: '#FFFFFF',
  surface: '#F2F2F6',
  tabBar: '#2E2739',
  textPrimary: '#202C43',
  textInverse: '#FFFFFF',
  textMuted: '#8F8F8F',
  border: '#DBDBDF',
  divider: '#EFEFEF',
  danger: '#E26CA5',
  black: '#000000',

  /** Genre pill palette, cycled in order (matches the design). */
  genres: ['#15D2BC', '#E26CA5', '#564CA3', '#CD9D0F'],

  seat: {
    selected: '#CD9D0F',
    unavailable: '#D8D8D8',
    vip: '#564CA3',
    regular: '#61C3F2',
  },
} as const;

export type AppColors = typeof colors;
