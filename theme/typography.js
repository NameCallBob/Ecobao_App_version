// EcoBao 環飽 — 語意字級 scale(系統字)
// fontSize: 12 / 14 / 16 / 18 / 20 / 24 / 30

const fontSize = {
  caption: 12,
  label: 14,
  body: 16,
  subtitle: 18,
  h3: 20,
  h2: 24,
  h1: 30,
};

const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

const lineHeight = {
  caption: 16,
  label: 20,
  body: 24,
  subtitle: 26,
  h3: 28,
  h2: 32,
  h1: 38,
};

// 語意 text variant(AppText 直接對應)
const variants = {
  h1: { fontSize: fontSize.h1, lineHeight: lineHeight.h1, fontWeight: fontWeight.bold },
  h2: { fontSize: fontSize.h2, lineHeight: lineHeight.h2, fontWeight: fontWeight.bold },
  title: { fontSize: fontSize.h3, lineHeight: lineHeight.h3, fontWeight: fontWeight.semibold },
  subtitle: { fontSize: fontSize.subtitle, lineHeight: lineHeight.subtitle, fontWeight: fontWeight.semibold },
  body: { fontSize: fontSize.body, lineHeight: lineHeight.body, fontWeight: fontWeight.regular },
  bodyStrong: { fontSize: fontSize.body, lineHeight: lineHeight.body, fontWeight: fontWeight.semibold },
  label: { fontSize: fontSize.label, lineHeight: lineHeight.label, fontWeight: fontWeight.medium },
  caption: { fontSize: fontSize.caption, lineHeight: lineHeight.caption, fontWeight: fontWeight.regular },
};

const typography = { fontSize, fontWeight, lineHeight, variants };

export { fontSize, fontWeight, lineHeight, variants };
export default typography;
