// EcoBao 環飽 — Eco-Fresh 主題匯總
// 用法:
//   import theme from '../theme';           // theme.colors / theme.spacing ...
//   import { colors, spacing, radius } from '../theme';
//   const t = useTheme();                    // 回傳同一 theme 物件(預留 dark 切換)

import colors, { palette, darkColors } from './colors';
import typography, { fontSize, fontWeight, lineHeight, variants } from './typography';
import spacing, { radius, shadow, hitTarget } from './spacing';

const theme = {
  colors,
  palette,
  typography,
  fontSize,
  fontWeight,
  lineHeight,
  textVariants: variants,
  spacing,
  radius,
  shadow,
  hitTarget,
};

const darkTheme = { ...theme, colors: darkColors };

// 目前純常數;預留 scheme 參數以便日後接系統深色。
function useTheme(scheme = 'light') {
  return scheme === 'dark' ? darkTheme : theme;
}

export {
  theme,
  darkTheme,
  useTheme,
  colors,
  darkColors,
  palette,
  typography,
  fontSize,
  fontWeight,
  lineHeight,
  variants,
  spacing,
  radius,
  shadow,
  hitTarget,
};

export default theme;
