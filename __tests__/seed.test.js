import {
  stores,
  featuredStores,
  goods,
  orders,
  cartItems,
  notifications,
  account,
  getStoreById,
  getGoodsByStore,
} from '../data/seed';
import { hasDiscount } from '../lib/pricing';
import { ORDER_STATUS } from '../lib/orders';

describe('stores(店家 mock)', () => {
  it('每家店都有畫面需要的欄位', () => {
    expect(stores.length).toBeGreaterThan(0);
    stores.forEach((store) => {
      expect(typeof store.id).toBe('number');
      expect(store.name).toBeTruthy();
      expect(store.type).toBeTruthy();
      expect(store.badge).toBeTruthy();
      expect(store.pickup).toBeTruthy();
      expect(store.image).toBeTruthy();
    });
  });

  it('店家 id 不重複(FlatList key 才不會撞號)', () => {
    const ids = stores.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('評分落在 0–5 之間', () => {
    stores.forEach((store) => {
      expect(store.rating).toBeGreaterThanOrEqual(0);
      expect(store.rating).toBeLessThanOrEqual(5);
    });
  });

  it('featuredStores 是店家清單的前 5 家', () => {
    expect(featuredStores).toHaveLength(5);
    expect(featuredStores.map((s) => s.id)).toEqual(stores.slice(0, 5).map((s) => s.id));
  });
});

describe('goods(惜食商品)', () => {
  const list = goods('s1');

  it('依 prefix 產生唯一 id', () => {
    const ids = list.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id.startsWith('s1-')).toBe(true));
  });

  it('每項商品的惜食價都低於原價(才有折數可顯示)', () => {
    list.forEach((good) => {
      expect(hasDiscount(good.price, good.originalPrice)).toBe(true);
    });
  });

  it('不同店家的商品 id 不會互相衝突', () => {
    const a = goods('s1').map((g) => g.id);
    const b = goods('s2').map((g) => g.id);
    expect(a.some((id) => b.includes(id))).toBe(false);
  });
});

describe('getStoreById / getGoodsByStore', () => {
  it('取得指定店家並附上菜單', () => {
    const store = getStoreById(2);
    expect(store.id).toBe(2);
    expect(store.goods.length).toBeGreaterThan(0);
  });

  it('保留舊欄位別名 score(相容既有 StorePage)', () => {
    const store = getStoreById(2);
    expect(store.score).toBe(store.ratingCount);
  });

  it('id 不存在時回退到第一家店而不是 undefined', () => {
    expect(getStoreById(9999).id).toBe(stores[0].id);
    expect(getGoodsByStore(9999)).toHaveLength(goods('s1').length);
  });
});

describe('orders / cartItems / notifications / account', () => {
  it('訂單狀態都是定義好的狀態值', () => {
    const known = Object.values(ORDER_STATUS);
    orders.forEach((order) => expect(known).toContain(order.status));
  });

  it('購物車品項都有正整數數量與價格', () => {
    cartItems.forEach((item) => {
      expect(Number.isInteger(item.quantity)).toBe(true);
      expect(item.quantity).toBeGreaterThan(0);
      expect(item.price).toBeGreaterThan(0);
    });
  });

  it('購物車品項都帶原價,結帳列才算得出「已省多少」', () => {
    cartItems.forEach((item) => {
      expect(hasDiscount(item.price, item.originalPrice)).toBe(true);
    });
  });

  it('通知都有標題與內容', () => {
    notifications.forEach((n) => {
      expect(n.title).toBeTruthy();
      expect(n.content).toBeTruthy();
    });
  });

  it('帳戶為展示用假資料,不含真實個資', () => {
    expect(account.id).toBe('ECO-DEMO-0001');
    expect(account.email.endsWith('@ecobao.tw')).toBe(true);
    expect(account.savedMeals).toBeGreaterThan(0);
  });
});
