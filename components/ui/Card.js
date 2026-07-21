import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, shadow } from '../../theme';

/**
 * Card — 圓角 + 柔和陰影 + surface 底
 * @param {'soft'|'card'|'lift'|'none'} elevation  陰影預設
 * @param {'none'|'sm'|'md'|'lg'|'xl'} padding
 * @param {function} onPress  提供時可按壓(Pressable + 按壓回饋)
 */
const PAD = {
  none: 0,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
  xl: spacing.xl,
};

function Card({
  children,
  elevation = 'card',
  padding = 'lg',
  radius: r = radius.lg,
  onPress,
  style,
  ...rest
}) {
  const cardStyle = [
    styles.base,
    shadow[elevation] || shadow.card,
    { padding: PAD[padding] != null ? PAD[padding] : spacing.lg, borderRadius: r },
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [cardStyle, pressed && styles.pressed]}
        {...rest}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={cardStyle} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.995 }],
  },
});

export default Card;
