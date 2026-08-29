import { normalize, filterStores, filterGoods } from '../lib/search';
import { stores } from '../data/seed';

describe('normalize', () => {
  it('去除頭尾空白並轉小寫', () => {
    expect(normalize('  Bakery ')).toBe('bakery');
  });

  it('非字串回傳空字串', () => {
    expect(normalize(undefined)).toBe('');
    expect(normalize(123)).toBe('');
  });
});

describe('filterStores', () => {
  it('空查詢回傳完整清單', () => {
    expect(filterStores(stores, '')).toHaveLength(stores.length);
    expect(filterStores(stores, '   ')).toHaveLength(stores.length);
  });

  it('可用店名搜尋', () => {
    expect(filterStores(stores, '烘焙').map((s) => s.name)).toContain('晨光烘焙坊');
  });

  it('可用分類搜尋', () => {
    const result = filterStores(stores, '蔬食');
    expect(result.length).toBeGreaterThan(0);
    result.forEach((store) => {
      expect(`${store.name}${store.type}${store.badge}`).toContain('蔬食');
    });
  });

  it('可用優惠標籤搜尋', () => {
    expect(filterStores(stores, '惜福袋').map((s) => s.name)).toEqual(['日日蔬果舖']);
  });

  it('查無結果時回傳空陣列', () => {
    expect(filterStores(stores, 'zzz-不存在')).toEqual([]);
  });

  it('英文查詢忽略大小寫', () => {
    const data = [{ name: 'Green Hill', type: 'Vegan' }];
    expect(filterStores(data, 'GREEN')).toHaveLength(1);
  });

  it('非陣列輸入不拋錯', () => {
    expect(filterStores(null, '烘焙')).toEqual([]);
  });
});

describe('filterGoods', () => {
  const goods = [
    { id: 1, name: '惜食麵包盲盒', desc: '當日現烤剩餘麵包隨機組合' },
    { id: 2, name: '蔬果惜福袋', desc: '外觀小瑕疵的新鮮蔬果' },
  ];

  it('可用品名搜尋', () => {
    expect(filterGoods(goods, '盲盒').map((g) => g.id)).toEqual([1]);
  });

  it('可用描述搜尋', () => {
    expect(filterGoods(goods, '瑕疵').map((g) => g.id)).toEqual([2]);
  });

  it('空查詢回傳全部', () => {
    expect(filterGoods(goods, '')).toHaveLength(2);
  });
});
