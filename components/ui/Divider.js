import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme';

/**
 * Divider — 分隔線(取代到處 inline 的分隔線)
 * @param {'horizontal'|'vertical'} orientation
 * @param {number} inset   兩端內縮(水平線 marginHorizontal / 垂直線 marginVertical)
 * @param {number} spacingV  垂直外距(水平線用)
 * @param {string} color
 */
function Divider({
  orientation = 'horizontal',
  inset = 0,
  spacingV = spacing.md,
  color = colors.border,
  style,
}) {
  if (orientation === 'vertical') {
    return (
      <View
        style={[
          { width: StyleSheet.hairlineWidth, backgroundColor: color, alignSelf: 'stretch', marginVertical: inset },
          style,
        ]}
      />
    );
  }
  return (
    <View
      style={[
        { height: StyleSheet.hairlineWidth, backgroundColor: color, marginHorizontal: inset, marginVertical: spacingV },
        style,
      ]}
    />
  );
}

export default Divider;
