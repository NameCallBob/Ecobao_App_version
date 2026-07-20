import React from 'react';
import { Pressable, View, ActivityIndicator, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius, spacing, shadow, hitTarget } from '../../theme';

/**
 * AppButton — Eco-Fresh 主按鈕
 * @param {'primary'|'secondary'|'outline'|'ghost'|'danger'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {string} title
 * @param {string} icon        Ionicons 名稱(選)
 * @param {'left'|'right'} iconPosition
 * @param {boolean} loading     顯示 spinner 並禁用
 * @param {boolean} disabled
 * @param {boolean} fullWidth
 * @param {function} onPress
 *
 * 命中區 ≥44、Pressable 按壓回饋(opacity + scale)、Android ripple。
 */
const VARIANT = {
  primary: {
    bg: colors.primary,
    bgPressed: colors.primaryDark,
    fg: colors.textInverse,
    border: 'transparent',
    ripple: colors.primaryDark,
    shadow: shadow.soft,
  },
  secondary: {
    // 暖橙 CTA(優惠 / 結帳)
    bg: colors.accent,
    bgPressed: colors.accentDark,
    fg: colors.textInverse,
    border: 'transparent',
    ripple: colors.accentDark,
    shadow: shadow.soft,
  },
  outline: {
    bg: 'transparent',
    bgPressed: colors.primarySoft,
    fg: colors.primary,
    border: colors.primary,
    ripple: colors.primarySoft,
    shadow: shadow.none,
  },
  ghost: {
    bg: 'transparent',
    bgPressed: colors.surfaceAlt,
    fg: colors.primary,
    border: 'transparent',
    ripple: colors.surfaceAlt,
    shadow: shadow.none,
  },
  danger: {
    bg: colors.danger,
    bgPressed: colors.dangerDark,
    fg: colors.textInverse,
    border: 'transparent',
    ripple: colors.dangerDark,
    shadow: shadow.soft,
  },
};

const SIZE = {
  sm: { minHeight: hitTarget, paddingV: spacing.sm, paddingH: spacing.md, text: 'label', icon: 16, gap: spacing.xs },
  md: { minHeight: 48, paddingV: spacing.md, paddingH: spacing.lg, text: 'bodyStrong', icon: 18, gap: spacing.sm },
  lg: { minHeight: 56, paddingV: spacing.lg, paddingH: spacing.xl, text: 'subtitle', icon: 20, gap: spacing.sm },
};

function AppButton({
  variant = 'primary',
  size = 'md',
  title,
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  onPress,
  style,
  textStyle,
  ...rest
}) {
  const v = VARIANT[variant] || VARIANT.primary;
  const s = SIZE[size] || SIZE.md;
  const isDisabled = disabled || loading;

  const iconEl = icon ? (
    <Icon name={icon} size={s.icon} color={v.fg} />
  ) : null;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      android_ripple={{ color: v.ripple, borderless: false }}
      hitSlop={4}
      style={({ pressed }) => [
        styles.base,
        v.shadow,
        {
          backgroundColor: pressed && !isDisabled ? v.bgPressed : v.bg,
          borderColor: v.border,
          minHeight: s.minHeight,
          paddingVertical: s.paddingV,
          paddingHorizontal: s.paddingH,
          columnGap: s.gap,
        },
        fullWidth && styles.fullWidth,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={v.fg} />
      ) : (
        <>
          {iconPosition === 'left' && iconEl}
          {title != null && (
            <AppText variant={s.text} style={[{ color: v.fg }, textStyle]}>
              {title}
            </AppText>
          )}
          {iconPosition === 'right' && iconEl}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1.5,
  },
  fullWidth: {
    alignSelf: 'stretch',
    width: '100%',
  },
  pressed: {
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default AppButton;
