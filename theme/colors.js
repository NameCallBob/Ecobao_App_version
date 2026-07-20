// EcoBao 環飽 — Eco-Fresh 設計語言色票
// 清新永續 / Organic Biophilic。與 web 前端一致。

const palette = {
  // 主色 翠綠
  emerald700: '#047857', // primary dark
  emerald600: '#059669', // primary
  emerald500: '#10B981', // primary light
  // 森林深綠(深色區 / 導覽底)
  forest: '#154734',
  forestDeep: '#0E3325',
  // 暖橙(優惠 / CTA 點綴)
  amber600: '#D97706',
  amber500: '#F59E0B',
  amber700: '#B45309',
  // 中性
  bg: '#F5F9F4',
  card: '#FFFFFF',
  surfaceAlt: '#EEF4EC',
  text: '#14231C',
  textMuted: '#5A6B60',
  textInverse: '#FFFFFF',
  border: '#E0E9E2',
  borderStrong: '#C7D5CB',
  // 狀態
  success: '#059669',
  warning: '#D97706',
  danger: '#DC2626',
  dangerDark: '#B91C1C',
  info: '#0EA5E9',
  // 疊層
  overlay: 'rgba(20, 35, 28, 0.45)',
  shadow: '#0E3325',
  disabled: '#B8C6BC',
  disabledText: '#8FA394',
};

// 語意色鍵(元件優先用這些鍵)
const colors = {
  primary: palette.emerald600,
  primaryDark: palette.emerald700,
  primaryLight: palette.emerald500,
  primarySoft: '#D1FAE5', // 淺綠底(chip / badge 背景)
  forest: palette.forest,
  forestDeep: palette.forestDeep,
  accent: palette.amber600,
  accentLight: palette.amber500,
  accentDark: palette.amber700,
  accentSoft: '#FEF3C7', // 淺橙底(優惠 badge)

  background: palette.bg,
  card: palette.card,
  surface: palette.card,
  surfaceAlt: palette.surfaceAlt,

  text: palette.text,
  textMuted: palette.textMuted,
  textInverse: palette.textInverse,

  border: palette.border,
  borderStrong: palette.borderStrong,

  success: palette.success,
  successSoft: '#D1FAE5',
  warning: palette.warning,
  warningSoft: '#FEF3C7',
  danger: palette.danger,
  dangerDark: palette.dangerDark,
  dangerSoft: '#FEE2E2',
  info: palette.info,
  infoSoft: '#E0F2FE',

  overlay: palette.overlay,
  shadow: palette.shadow,
  disabled: palette.disabled,
  disabledText: palette.disabledText,

  // 星等 / 評分
  rating: palette.amber500,
};

// 預留 dark(暫以 forest 為底,尚未全面使用)
const darkColors = {
  ...colors,
  background: palette.forestDeep,
  card: palette.forest,
  surface: palette.forest,
  surfaceAlt: '#1C5A42',
  text: '#EAF3ED',
  textMuted: '#A9C2B3',
  border: '#1C5A42',
  borderStrong: '#2A6E52',
};

export { palette, colors, darkColors };
export default colors;
