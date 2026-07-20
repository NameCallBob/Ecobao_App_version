import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius, spacing } from '../../theme';

/**
 * RatingBadge — 以 icon 星取代 emoji「★」的評分標籤
 * @param {number} rating
 * @param {number} count   評分數(選)
 * @param {'sm'|'md'} size
 * @param {'pill'|'plain'} appearance  pill=淺底膠囊 / plain=無底
 */
function RatingBadge({ rating, count, size = 'md', appearance = 'pill', style }) {
  const iconSize = size === 'sm' ? 12 : 14;
  const textVariant = size === 'sm' ? 'caption' : 'label';
  return (
    <View style={[styles.base, appearance === 'pill' && styles.pill, style]}>
      <Icon name="star" size={iconSize} color={colors.rating} style={styles.icon} />
      <AppText variant={textVariant} weight="600">
        {rating}
      </AppText>
      {count != null ? (
        <AppText variant={textVariant} color="muted" style={styles.count}>
          ({count})
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pill: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
  },
  icon: {
    marginRight: 3,
  },
  count: {
    marginLeft: 3,
  },
});

export default RatingBadge;
