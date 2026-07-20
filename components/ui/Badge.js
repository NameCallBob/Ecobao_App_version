import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius, spacing } from '../../theme';

/**
 * Badge — 狀態標籤(柔和底色 + 對應語意色文字)
 * @param {'success'|'warning'|'danger'|'info'|'primary'|'accent'|'neutral'} tone
 * @param {string} label
 * @param {string} icon   Ionicons 名稱(選)
 * @param {'solid'|'soft'} appearance  solid=實色底白字 / soft=淺底深字
 */
const TONE = {
  success: { fg: colors.success, soft: colors.successSoft },
  warning: { fg: colors.warning, soft: colors.warningSoft },
  danger: { fg: colors.danger, soft: colors.dangerSoft },
  info: { fg: colors.info, soft: colors.infoSoft },
  primary: { fg: colors.primary, soft: colors.primarySoft },
  accent: { fg: colors.accent, soft: colors.accentSoft },
  neutral: { fg: colors.textMuted, soft: colors.surfaceAlt },
};

function Badge({ tone = 'primary', label, icon, appearance = 'soft', style }) {
  const t = TONE[tone] || TONE.primary;
  const solid = appearance === 'solid';
  const bg = solid ? t.fg : t.soft;
  const fg = solid ? colors.textInverse : t.fg;

  return (
    <View style={[styles.base, { backgroundColor: bg }, style]}>
      {icon ? <Icon name={icon} size={12} color={fg} style={styles.icon} /> : null}
      <AppText variant="caption" weight="600" style={{ color: fg }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
  },
  icon: {
    marginRight: 4,
  },
});

export default Badge;
