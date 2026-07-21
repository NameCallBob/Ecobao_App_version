import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius, spacing, hitTarget } from '../../theme';

/**
 * Chip — 可選取的類別 / 篩選標籤
 * @param {string} label
 * @param {boolean} selected
 * @param {string} icon   Ionicons 名稱(選)
 * @param {function} onPress
 */
function Chip({ label, selected = false, icon, onPress, style, ...rest }) {
  const fg = selected ? colors.textInverse : colors.text;
  const interactive = typeof onPress === 'function';

  return (
    <Pressable
      onPress={onPress}
      disabled={!interactive}
      hitSlop={6}
      style={({ pressed }) => [
        styles.base,
        selected ? styles.selected : styles.unselected,
        pressed && interactive && styles.pressed,
        style,
      ]}
      {...rest}
    >
      {icon ? <Icon name={icon} size={14} color={fg} style={styles.icon} /> : null}
      <AppText variant="label" weight={selected ? '600' : '500'} style={{ color: fg }}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  unselected: {
    backgroundColor: colors.card,
    borderColor: colors.border,
  },
  selected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  icon: {
    marginRight: 4,
  },
});

export default Chip;
