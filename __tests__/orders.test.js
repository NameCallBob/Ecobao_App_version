import {
  ORDER_STATUS,
  isActive,
  splitOrders,
  sortOrders,
  orderTotal,
  savedMealCount,
} from '../lib/orders';

const preparing = { id: 1, status: ORDER_STATUS.PREPARING, price: 59, quantity: 2 };
const ready = { id: 2, status: ORDER_STATUS.READY, price: 39, quantity: 1 };
const done = { id: 3, status: ORDER_STATUS.DONE, price: 65, quantity: 2 };
const cancelled = { id: 4, status: ORDER_STATUS.CANCELLED, price: 65, quantity: 1 };

describe('isActive', () => {
  it('準備中與可取餐屬於進行中', () => {
    expect(isActive(preparing)).toBe(true);
    expect(isActive(ready)).toBe(true);
  });

  it('已完成與已取消不算進行中', () => {
    expect(isActive(done)).toBe(false);
    expect(isActive(cancelled)).toBe(false);
  });

  it('未知狀態不算進行中', () => {
    expect(isActive({ status: '???' })).toBe(false);
    expect(isActive(undefined)).toBe(false);
  });
});

describe('splitOrders', () => {
  it('拆成進行中與歷史兩組', () => {
    const { active, history } = splitOrders([preparing, done, ready, cancelled]);
    expect(active.map((o) => o.id)).toEqual([1, 2]);
    expect(history.map((o) => o.id)).toEqual([3, 4]);
  });

  it('非陣列輸入回傳兩個空陣列', () => {
    expect(splitOrders(null)).toEqual({ active: [], history: [] });
  });
});

describe('sortOrders', () => {
  it('可取餐排最前,已完成排最後', () => {
    expect(sortOrders([done, preparing, ready]).map((o) => o.id)).toEqual([2, 1, 3]);
  });

  it('同狀態維持原本順序(穩定排序)', () => {
    const a = { id: 'a', status: ORDER_STATUS.PREPARING };
    const b = { id: 'b', status: ORDER_STATUS.PREPARING };
    expect(sortOrders([a, b]).map((o) => o.id)).toEqual(['a', 'b']);
  });

  it('未知狀態排在所有已知狀態之後', () => {
    const weird = { id: 'x', status: '外星狀態' };
    expect(sortOrders([weird, done]).map((o) => o.id)).toEqual([3, 'x']);
  });

  it('不修改原陣列', () => {
    const input = [done, ready];
    sortOrders(input);
    expect(input.map((o) => o.id)).toEqual([3, 2]);
  });
});

describe('orderTotal', () => {
  it('單價乘數量', () => {
    expect(orderTotal(preparing)).toBe(118);
  });

  it('缺數量視為 1 份,缺價格視為 0', () => {
    expect(orderTotal({ price: 59 })).toBe(59);
    expect(orderTotal({ quantity: 3 })).toBe(0);
  });
});

describe('savedMealCount', () => {
  it('只累計已完成訂單的份數', () => {
    expect(savedMealCount([preparing, ready, done])).toBe(2);
  });

  it('沒有已完成訂單時為 0', () => {
    expect(savedMealCount([preparing, ready])).toBe(0);
  });
});
