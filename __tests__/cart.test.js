import {
  clampQuantity,
  addItem,
  removeItem,
  updateQuantity,
  cartSubtotal,
  cartItemCount,
  cartSavings,
  groupByStore,
  cartSummary,
  MAX_QUANTITY,
} from '../lib/cart';

const bread = { id: 'b1', name: '惜食麵包盲盒', price: 59, originalPrice: 150, store: '晨光烘焙坊' };
const veg = { id: 'v1', name: '蔬果惜福袋', price: 39, originalPrice: 99, store: '日日蔬果舖' };

describe('clampQuantity', () => {
  it('下限為 1,不可歸零或為負', () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(-5)).toBe(1);
  });

  it('上限為 99', () => {
    expect(clampQuantity(500)).toBe(MAX_QUANTITY);
  });

  it('非數字回退到下限', () => {
    expect(clampQuantity(undefined)).toBe(1);
    expect(clampQuantity(NaN)).toBe(1);
  });

  it('小數無條件捨去為整數', () => {
    expect(clampQuantity(3.9)).toBe(3);
  });
});

describe('addItem', () => {
  it('加入新商品並帶上數量', () => {
    const cart = addItem([], bread, 2);
    expect(cart).toHaveLength(1);
    expect(cart[0]).toMatchObject({ id: 'b1', quantity: 2 });
  });

  it('相同商品累加數量而非重複列出', () => {
    const cart = addItem(addItem([], bread, 2), bread, 3);
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(5);
  });

  it('不會修改原本的購物車陣列(不可變)', () => {
    const original = [{ ...bread, quantity: 1 }];
    const next = addItem(original, bread, 1);
    expect(original[0].quantity).toBe(1);
    expect(next[0].quantity).toBe(2);
    expect(next).not.toBe(original);
  });

  it('忽略沒有 id 的商品', () => {
    expect(addItem([], { name: '壞資料' }, 1)).toEqual([]);
  });
});

describe('removeItem / updateQuantity', () => {
  const cart = [
    { ...bread, quantity: 2 },
    { ...veg, quantity: 1 },
  ];

  it('依 id 移除品項', () => {
    expect(removeItem(cart, 'b1').map((i) => i.id)).toEqual(['v1']);
  });

  it('移除不存在的 id 時內容不變', () => {
    expect(removeItem(cart, 'nope')).toHaveLength(2);
  });

  it('更新數量', () => {
    expect(updateQuantity(cart, 'b1', 7)[0].quantity).toBe(7);
  });

  it('數量降到 0 等同移除品項', () => {
    expect(updateQuantity(cart, 'b1', 0).map((i) => i.id)).toEqual(['v1']);
  });
});

describe('金額與惜食效益計算', () => {
  const cart = [
    { ...bread, quantity: 2 }, // 59 x 2 = 118,省 (150-59) x 2 = 182
    { ...veg, quantity: 1 }, // 39 x 1 = 39,省 60
  ];

  it('小計為單價乘數量的加總', () => {
    expect(cartSubtotal(cart)).toBe(157);
  });

  it('件數為數量加總', () => {
    expect(cartItemCount(cart)).toBe(3);
  });

  it('相對原價累計省下的金額', () => {
    expect(cartSavings(cart)).toBe(242);
  });

  it('沒有原價的品項不計入節省金額', () => {
    expect(cartSavings([{ id: 'x', price: 50, quantity: 1 }])).toBe(0);
  });

  it('空車 / 非陣列輸入回傳 0 而不拋錯', () => {
    expect(cartSubtotal([])).toBe(0);
    expect(cartSubtotal(null)).toBe(0);
    expect(cartItemCount(undefined)).toBe(0);
  });

  it('缺少 quantity 的品項視為 1 份', () => {
    expect(cartSubtotal([{ id: 'x', price: 50 }])).toBe(50);
  });
});

describe('groupByStore', () => {
  it('依店家分組並保留首次出現順序', () => {
    const grouped = groupByStore([
      { ...bread, quantity: 1 },
      { ...veg, quantity: 1 },
      { ...bread, id: 'b2', quantity: 1 },
    ]);
    expect(grouped.map((g) => g.store)).toEqual(['晨光烘焙坊', '日日蔬果舖']);
    expect(grouped[0].items).toHaveLength(2);
  });

  it('沒有店家欄位者歸到「其他」', () => {
    expect(groupByStore([{ id: 'x', price: 10 }])[0].store).toBe('其他');
  });
});

describe('cartSummary', () => {
  it('一次回傳結帳列需要的數字', () => {
    expect(cartSummary([{ ...bread, quantity: 2 }])).toEqual({
      count: 2,
      subtotal: 118,
      savings: 182,
      isEmpty: false,
    });
  });

  it('空車標記 isEmpty', () => {
    expect(cartSummary([]).isEmpty).toBe(true);
    expect(cartSummary(null).isEmpty).toBe(true);
  });
});
