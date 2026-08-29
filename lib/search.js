// EcoBao 環飽 — 搜尋 / 篩選(純函式)

/**
 * 正規化查詢字串:去頭尾空白 + 轉小寫。
 */
function normalize(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function matches(haystack, query) {
  return normalize(haystack).includes(query);
}

/**
 * 依店名 / 分類 / 標籤篩選店家。空查詢回傳完整清單。
 */
function filterStores(stores, query) {
  const list = Array.isArray(stores) ? stores : [];
  const q = normalize(query);
  if (!q) return list;
  return list.filter(
    (store) => matches(store?.name, q) || matches(store?.type, q) || matches(store?.badge, q)
  );
}

/**
 * 依品名 / 描述篩選商品。空查詢回傳完整清單。
 */
function filterGoods(goods, query) {
  const list = Array.isArray(goods) ? goods : [];
  const q = normalize(query);
  if (!q) return list;
  return list.filter((good) => matches(good?.name, q) || matches(good?.desc, q));
}

export { normalize, filterStores, filterGoods };

export default { normalize, filterStores, filterGoods };
