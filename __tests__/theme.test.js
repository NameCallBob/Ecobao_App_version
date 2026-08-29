import theme, { useTheme, colors, darkColors, spacing, radius, shadow, hitTarget, variants } from '../theme';
import { ROUTES } from '../navigation/routes';

const HEX = /^#[0-9A-Fa-f]{6}$/;

describe('Eco-Fresh design tokens', () => {
  it('主色為翠綠 #059669', () => {
    expect(colors.primary).toBe('#059669');
  });

  it('語意色鍵齊備且皆為合法色值', () => {
    ['primary', 'accent', 'success', 'warning', 'danger', 'background', 'card', 'text', 'border'].forEach(
      (key) => {
        expect(colors[key]).toMatch(HEX);
      }
    );
  });

  it('深色色票覆蓋背景 / 文字,其餘沿用亮色', () => {
    expect(darkColors.background).not.toBe(colors.background);
    expect(darkColors.text).not.toBe(colors.text);
    expect(darkColors.primary).toBe(colors.primary);
  });

  it('間距為 4 的倍數', () => {
    Object.values(spacing).forEach((value) => {
      expect(value % 4).toBe(0);
    });
  });

  it('圓角由小到大遞增', () => {
    expect(radius.sm).toBeLessThan(radius.md);
    expect(radius.md).toBeLessThan(radius.lg);
    expect(radius.lg).toBeLessThan(radius.xl);
    expect(radius.xl).toBeLessThan(radius.full);
  });

  it('最小命中區符合無障礙規範(≥ 44)', () => {
    expect(hitTarget).toBeGreaterThanOrEqual(44);
  });

  it('陰影由 soft → card → lift 逐級加強', () => {
    expect(shadow.soft.elevation).toBeLessThan(shadow.card.elevation);
    expect(shadow.card.elevation).toBeLessThan(shadow.lift.elevation);
  });

  it('字級 variant 由 caption 到 h1 遞增,且行高不小於字級', () => {
    const order = ['caption', 'label', 'body', 'subtitle', 'title', 'h2', 'h1'];
    order.forEach((name) => {
      const v = variants[name];
      expect(v).toBeDefined();
      expect(v.lineHeight).toBeGreaterThanOrEqual(v.fontSize);
    });
    for (let i = 1; i < order.length; i += 1) {
      expect(variants[order[i]].fontSize).toBeGreaterThanOrEqual(variants[order[i - 1]].fontSize);
    }
  });
});

describe('useTheme', () => {
  it('預設回傳亮色主題', () => {
    expect(useTheme().colors.background).toBe(colors.background);
    expect(useTheme()).toBe(theme);
  });

  it('傳入 dark 時切換到深色色票', () => {
    expect(useTheme('dark').colors.background).toBe(darkColors.background);
  });
});

describe('navigation routes', () => {
  it('route 名稱唯一,避免導覽衝突', () => {
    const names = Object.values(ROUTES);
    expect(new Set(names).size).toBe(names.length);
  });

  it('底部分頁所需的 route 都存在', () => {
    ['HOME', 'BROWSE', 'CART', 'NOTIFY', 'ACCOUNT', 'STORE', 'ORDERS'].forEach((key) => {
      expect(ROUTES[key]).toBeTruthy();
    });
  });
});
