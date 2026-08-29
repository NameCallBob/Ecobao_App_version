// EcoBao 環飽 — 價格 / 折數計算(純函式,無 UI 相依)
// 剩食商品皆以「原價 → 惜食價」呈現,折數採台式「幾折」說法。

const DEFAULT_CURRENCY = 'NT$';

/**
 * 金額格式化。
 * @param {number} amount
 * @param {string} currency
 * @returns {string} 例:formatCurrency(59) === 'NT$59'
 */
function formatCurrency(amount, currency = DEFAULT_CURRENCY) {
  const value = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${currency}${value}`;
}

/**
 * 是否構成有效折扣(原價須為正數且大於惜食價)。
 */
function hasDiscount(price, originalPrice) {
  return (
    typeof price === 'number' &&
    typeof originalPrice === 'number' &&
    Number.isFinite(price) &&
    Number.isFinite(originalPrice) &&
    originalPrice > 0 &&
    price < originalPrice
  );
}

/**
 * 台式折數(幾折),四捨五入至小數 1 位。
 * 例:price 59 / original 150 → 3.9(3.9 折)
 * @returns {number|null} 無有效折扣時回傳 null
 */
function discountTenths(price, originalPrice) {
  if (!hasDiscount(price, originalPrice)) return null;
  return Math.round((price / originalPrice) * 100) / 10;
}

/**
 * 折數標籤,供 Badge 顯示。
 * @returns {string|null} 例:'3.9 折'
 */
function formatDiscount(price, originalPrice) {
  const tenths = discountTenths(price, originalPrice);
  if (tenths === null) return null;
  return `${tenths} 折`;
}

/**
 * 省下的金額(原價 − 惜食價)。無折扣時為 0。
 */
function savedAmount(price, originalPrice) {
  if (!hasDiscount(price, originalPrice)) return 0;
  return originalPrice - price;
}

/**
 * 省下的百分比(整數)。例:59 / 150 → 61
 */
function savedPercent(price, originalPrice) {
  if (!hasDiscount(price, originalPrice)) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export {
  DEFAULT_CURRENCY,
  formatCurrency,
  hasDiscount,
  discountTenths,
  formatDiscount,
  savedAmount,
  savedPercent,
};

export default {
  DEFAULT_CURRENCY,
  formatCurrency,
  hasDiscount,
  discountTenths,
  formatDiscount,
  savedAmount,
  savedPercent,
};
