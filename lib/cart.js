// EcoBao 環飽 — 購物車運算(純函式,不可變更新,無 UI 相依)

import { savedAmount } from './pricing';

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

/**
 * 數量夾在 1–99 之間;非數字回傳最小值。
 */
function clampQuantity(quantity, min = MIN_QUANTITY, max = MAX_QUANTITY) {
  if (!Number.isFinite(quantity)) return min;
  return Math.min(max, Math.max(min, Math.trunc(quantity)));
}

/**
 * 加入商品。已存在(同 id)則累加數量,否則附加到最後。
 * @returns {Array} 新的購物車陣列(不修改原陣列)
 */
function addItem(cart, item, quantity = 1) {
  const list = Array.isArray(cart) ? cart : [];
  if (!item || item.id === undefined || item.id === null) return list;
  const qty = clampQuantity(quantity);
  const existing = list.find((row) => row.id === item.id);
  if (!existing) {
    return [...list, { ...item, quantity: qty }];
  }
  return list.map((row) =>
    row.id === item.id ? { ...row, quantity: clampQuantity(row.quantity + qty) } : row
  );
}

/**
 * 移除指定 id 的商品。
 */
function removeItem(cart, id) {
  return (Array.isArray(cart) ? cart : []).filter((item) => item.id !== id);
}

/**
 * 更新數量。數量 <= 0 視為移除該品項。
 */
function updateQuantity(cart, id, quantity) {
  const list = Array.isArray(cart) ? cart : [];
  if (Number.isFinite(quantity) && quantity <= 0) return removeItem(list, id);
  return list.map((item) =>
    item.id === id ? { ...item, quantity: clampQuantity(quantity) } : item
  );
}

/**
 * 小計金額(price × quantity 加總)。缺少數量者視為 1。
 */
function cartSubtotal(cart) {
  return (Array.isArray(cart) ? cart : []).reduce((sum, item) => {
    const price = Number.isFinite(item?.price) ? item.price : 0;
    const qty = Number.isFinite(item?.quantity) ? item.quantity : 1;
    return sum + price * qty;
  }, 0);
}

/**
 * 品項總件數(含數量)。
 */
function cartItemCount(cart) {
  return (Array.isArray(cart) ? cart : []).reduce(
    (sum, item) => sum + (Number.isFinite(item?.quantity) ? item.quantity : 1),
    0
  );
}

/**
 * 相對原價共省下的金額(惜食效益)。無原價的品項不計入。
 */
function cartSavings(cart) {
  return (Array.isArray(cart) ? cart : []).reduce((sum, item) => {
    const qty = Number.isFinite(item?.quantity) ? item.quantity : 1;
    return sum + savedAmount(item?.price, item?.originalPrice) * qty;
  }, 0);
}

/**
 * 依店家分組,方便顯示「同店合併取餐」。
 * @returns {Array<{store: string, items: Array}>} 保持首次出現的店家順序
 */
function groupByStore(cart) {
  const order = [];
  const map = new Map();
  (Array.isArray(cart) ? cart : []).forEach((item) => {
    const store = item?.store || '其他';
    if (!map.has(store)) {
      map.set(store, []);
      order.push(store);
    }
    map.get(store).push(item);
  });
  return order.map((store) => ({ store, items: map.get(store) }));
}

/**
 * 購物車摘要,供結帳列一次取用。
 */
function cartSummary(cart) {
  return {
    count: cartItemCount(cart),
    subtotal: cartSubtotal(cart),
    savings: cartSavings(cart),
    isEmpty: !Array.isArray(cart) || cart.length === 0,
  };
}

export {
  MIN_QUANTITY,
  MAX_QUANTITY,
  clampQuantity,
  addItem,
  removeItem,
  updateQuantity,
  cartSubtotal,
  cartItemCount,
  cartSavings,
  groupByStore,
  cartSummary,
};

export default {
  clampQuantity,
  addItem,
  removeItem,
  updateQuantity,
  cartSubtotal,
  cartItemCount,
  cartSavings,
  groupByStore,
  cartSummary,
};
