import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme';

/**
 * ScreenContainer — 統一頁面容器:尊重 safe area + Eco-Fresh 背景。
 * 取代各頁 `paddingTop: '15%'` 的假 safe area。
 * @param {Array<'top'|'bottom'|'left'|'right'>} edges  safe area 邊(預設 top+bottom+left+right)
 * @param {'none'|'sm'|'md'|'lg'|'xl'} padding  水平內距
 * @param {string} background  背景色(預設 background token)
 */
const PAD = {
  none: 0,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
  xl: spacing.xl,
};

function ScreenContainer({
  children,
  edges = ['top', 'bottom', 'left', 'right'],
  padding = 'lg',
  background = colors.background,
  style,
  ...rest
}) {
  const pad = PAD[padding] != null ? PAD[padding] : spacing.lg;
  return (
    <SafeAreaView
      edges={edges}
      style={[styles.base, { backgroundColor: background }, style]}
      {...rest}
    >
      <View style={{ flex: 1, paddingHorizontal: pad }}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
  },
});

export default ScreenContainer;
