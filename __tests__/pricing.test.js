import {
  formatCurrency,
  hasDiscount,
  discountTenths,
  formatDiscount,
  savedAmount,
  savedPercent,
} from '../lib/pricing';

describe('formatCurrency', () => {
  it('預設加上 NT$ 前綴', () => {
    expect(formatCurrency(59)).toBe('NT$59');
  });

  it('可換幣別符號', () => {
    expect(formatCurrency(59, '$')).toBe('$59');
  });

  it('小數四捨五入為整數', () => {
    expect(formatCurrency(58.6)).toBe('NT$59');
  });

  it('非數字視為 0,不會印出 NaN', () => {
    expect(formatCurrency(undefined)).toBe('NT$0');
    expect(formatCurrency(NaN)).toBe('NT$0');
  });
});

describe('hasDiscount', () => {
  it('原價高於惜食價才算折扣', () => {
    expect(hasDiscount(59, 150)).toBe(true);
  });

  it('原價等於或低於惜食價不算折扣', () => {
    expect(hasDiscount(150, 150)).toBe(false);
    expect(hasDiscount(160, 150)).toBe(false);
  });

  it('缺少原價或原價為 0 不算折扣', () => {
    expect(hasDiscount(59, undefined)).toBe(false);
    expect(hasDiscount(59, 0)).toBe(false);
  });
});

describe('discountTenths / formatDiscount(台式折數)', () => {
  it('半價為 5 折', () => {
    expect(discountTenths(50, 100)).toBe(5);
    expect(formatDiscount(50, 100)).toBe('5 折');
  });

  it('四捨五入到小數一位', () => {
    // 59 / 150 = 39.33% → 3.9 折
    expect(discountTenths(59, 150)).toBe(3.9);
    expect(formatDiscount(59, 150)).toBe('3.9 折');
  });

  it('seed 的主廚便當 65/120 為 5.4 折', () => {
    expect(formatDiscount(65, 120)).toBe('5.4 折');
  });

  it('沒有有效折扣時回傳 null(UI 不顯示 badge)', () => {
    expect(discountTenths(150, 150)).toBeNull();
    expect(formatDiscount(150, 100)).toBeNull();
    expect(formatDiscount(59, null)).toBeNull();
  });
});

describe('savedAmount / savedPercent', () => {
  it('算出省下的金額', () => {
    expect(savedAmount(59, 150)).toBe(91);
  });

  it('算出省下的百分比(整數)', () => {
    expect(savedPercent(59, 150)).toBe(61);
  });

  it('無折扣時皆為 0', () => {
    expect(savedAmount(150, 150)).toBe(0);
    expect(savedPercent(150, 100)).toBe(0);
  });
});
