import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, radius, spacing} from '@theme';
import type {TabParamList} from '@navigation/types';
import {AppText} from './AppText';
import {Button} from './Button';
import {Screen} from './Screen';

export type PlaceholderHighlight = {
  icon: string;
  label: string;
  description: string;
};

type Props = {
  title: string;
  icon: string;
  headline: string;
  description: string;
  /** What this tab will do once it ships — three at most reads best. */
  highlights: PlaceholderHighlight[];
};

/**
 * Destination for tabs outside this assignment's scope. It states what the
 * section will hold and routes the user somewhere useful, rather than leaving
 * them on a dead end.
 */
export const PlaceholderScreen: React.FC<Props> = ({
  title,
  icon,
  headline,
  description,
  highlights,
}) => {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="screenTitle">{title}</AppText>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.badge}>
          <Icon name={icon} size={30} color={colors.primary} />
        </View>

        <View style={styles.pill}>
          <View style={styles.dot} />
          <AppText variant="caption" color={colors.primary}>
            In development
          </AppText>
        </View>

        <AppText variant="title" style={styles.headline}>
          {headline}
        </AppText>
        <AppText variant="body" style={styles.description}>
          {description}
        </AppText>

        <View style={styles.card}>
          {highlights.map((highlight, index) => (
            <View
              key={highlight.label}
              style={[styles.row, index > 0 && styles.rowSpacing]}>
              <View style={styles.rowIcon}>
                <Icon name={highlight.icon} size={18} color={colors.primary} />
              </View>
              <View style={styles.rowText}>
                <AppText variant="rowTitle">{highlight.label}</AppText>
                <AppText variant="caption" style={styles.rowDescription}>
                  {highlight.description}
                </AppText>
              </View>
            </View>
          ))}
        </View>

        <Button
          label="Browse movies"
          variant="outline"
          icon="play-circle-outline"
          onPress={() => navigation.navigate('Watch')}
          style={styles.cta}
        />
      </ScrollView>
    </Screen>
  );
};

const BADGE_SIZE = 64;

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxl,
    alignItems: 'center',
  },
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginTop: spacing.lg,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: spacing.sm,
  },
  headline: {marginTop: spacing.lg, textAlign: 'center'},
  description: {
    marginTop: spacing.sm,
    textAlign: 'center',
    color: colors.textMuted,
    maxWidth: 300,
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: colors.headerBackground,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginTop: spacing.xxl,
  },
  row: {flexDirection: 'row', alignItems: 'flex-start'},
  rowSpacing: {marginTop: spacing.lg},
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  rowText: {flex: 1},
  rowDescription: {marginTop: 2},
  cta: {alignSelf: 'stretch', marginTop: spacing.xxl},
});
