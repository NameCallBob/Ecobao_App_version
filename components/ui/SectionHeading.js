import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, spacing } from '../../theme';

/**
 * SectionHeading — 區塊標題(取代散落的 heading style)
 * @param {string} title
 * @param {string} icon      Ionicons 名稱(選)
 * @param {'h1'|'h2'|'title'|'subtitle'} variant  預設 h2
 * @param {node} action      右側動作(選)
 */
function SectionHeading({ title, icon, variant = 'h2', action, style }) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.left}>
        {icon ? <Icon name={icon} size={20} color={colors.primary} style={styles.icon} /> : null}
        <AppText variant={variant}>{title}</AppText>
      </View>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: spacing.md,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
  icon: {
    marginRight: 2,
  },
});

export default SectionHeading;
