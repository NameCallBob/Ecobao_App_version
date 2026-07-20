import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, variants as textVariants } from '../../theme';

/**
 * AppText — 語意文字元件
 * @param {'h1'|'h2'|'title'|'subtitle'|'body'|'bodyStrong'|'label'|'caption'} variant
 * @param {'text'|'muted'|'inverse'|'primary'|'accent'|'success'|'warning'|'danger'|'info'|string} color
 *        語意鍵或任意色碼字串
 * @param {'auto'|'left'|'center'|'right'} align
 * @param {'400'|'500'|'600'|'700'|'bold'|'normal'} weight  覆寫字重(選)
 */
const COLOR_MAP = {
  text: colors.text,
  muted: colors.textMuted,
  inverse: colors.textInverse,
  primary: colors.primary,
  accent: colors.accent,
  success: colors.success,
  warning: colors.warning,
  danger: colors.danger,
  info: colors.info,
};

function AppText({
  variant = 'body',
  color = 'text',
  align,
  weight,
  style,
  children,
  ...rest
}) {
  const base = textVariants[variant] || textVariants.body;
  const resolvedColor = COLOR_MAP[color] || color;

  return (
    <Text
      style={[
        base,
        { color: resolvedColor },
        align && { textAlign: align },
        weight && { fontWeight: weight },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export default AppText;
