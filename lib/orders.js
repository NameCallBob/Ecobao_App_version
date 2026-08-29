// EcoBao 環飽 — 訂單狀態運算(純函式)

const ORDER_STATUS = {
  PREPARING: '準備中',
  READY: '可取餐',
  DONE: '已完成',
  CANCELLED: '已取消',
};

// 進行中的狀態(仍需使用者行動)
const ACTIVE_STATUSES = [ORDER_STATUS.PREPARING, ORDER_STATUS.READY];

// 清單排序權重:可取餐最優先,其次準備中,已結束的排最後
const STATUS_WEIGHT = {
  [ORDER_STATUS.READY]: 0,
  [ORDER_STATUS.PREPARING]: 1,
  [ORDER_STATUS.DONE]: 2,
  [ORDER_STATUS.CANCELLED]: 3,
};

function isActive(order) {
  return ACTIVE_STATUSES.includes(order?.status);
}

/**
 * 拆成進行中 / 已結束兩組。
 */
function splitOrders(orders) {
  const list = Array.isArray(orders) ? orders : [];
  return {
    active: list.filter(isActive),
    history: list.filter((order) => !isActive(order)),
  };
}

/**
 * 依狀態權重排序(穩定排序:同權重維持原順序)。
 */
function sortOrders(orders) {
  const list = Array.isArray(orders) ? orders : [];
  return list
    .map((order, index) => ({ order, index }))
    .sort((a, b) => {
      const wa = STATUS_WEIGHT[a.order?.status] ?? 9;
      const wb = STATUS_WEIGHT[b.order?.status] ?? 9;
      return wa === wb ? a.index - b.index : wa - wb;
    })
    .map((entry) => entry.order);
}

/**
 * 單筆訂單金額。
 */
function orderTotal(order) {
  const price = Number.isFinite(order?.price) ? order.price : 0;
  const qty = Number.isFinite(order?.quantity) ? order.quantity : 1;
  return price * qty;
}

/**
 * 已完成訂單累計拯救的餐數(惜食影響力)。
 */
function savedMealCount(orders) {
  return (Array.isArray(orders) ? orders : [])
    .filter((order) => order?.status === ORDER_STATUS.DONE)
    .reduce((sum, order) => sum + (Number.isFinite(order.quantity) ? order.quantity : 1), 0);
}

export { ORDER_STATUS, ACTIVE_STATUSES, isActive, splitOrders, sortOrders, orderTotal, savedMealCount };

export default { ORDER_STATUS, isActive, splitOrders, sortOrders, orderTotal, savedMealCount };
