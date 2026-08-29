// EcoBao 環飽 — 前端 mock 資料(剩食主題)
// 全 app 共用的 seed,取代各檔重複硬編的 testdata。
// 純前端展示用,無任何後端連線。

const storeImg = require('../images/store.jpg');
const mcImg = require('../images/mc.png');
const goodImg = require('../images/test.png');

// 剩食商品(即期 / 餘量惜食價,含原價以顯示折數)
function goods(prefix) {
  return [
    { id: `${prefix}-1`, name: '惜食麵包盲盒', desc: '當日現烤剩餘麵包隨機組合', price: 59, originalPrice: 150, image: goodImg },
    { id: `${prefix}-2`, name: '蔬果惜福袋', desc: '外觀小瑕疵的新鮮蔬果', price: 39, originalPrice: 99, image: goodImg },
    { id: `${prefix}-3`, name: '主廚今日便當', desc: '打烊前限量供應', price: 65, originalPrice: 120, image: goodImg },
    { id: `${prefix}-4`, name: '烘焙可頌 x3', desc: '奶油可頌三入組', price: 49, originalPrice: 105, image: goodImg },
    { id: `${prefix}-5`, name: '手作甜點拼盤', desc: '每日不同的甜點組合', price: 79, originalPrice: 160, image: goodImg },
  ];
}

// 店家(剩食 / 惜食夥伴)
const stores = [
  { id: 1, name: '晨光烘焙坊', type: '烘焙 · 剩食盲盒', rating: 4.8, ratingCount: 326, tel: '07-3456789', address: '高雄市楠梓區建楠路 160 號', closingTime: '21:30', pickup: '今日 20:00–21:30', badge: '即期 5 折', image: storeImg },
  { id: 2, name: '綠丘蔬食餐桌', type: '蔬食 · 惜食便當', rating: 4.9, ratingCount: 512, tel: '07-2223344', address: '高雄市左營區博愛二路 88 號', closingTime: '20:00', pickup: '今日 18:30–20:00', badge: '限量便當', image: storeImg },
  { id: 3, name: '日日蔬果舖', type: '生鮮 · 醜蔬果', rating: 4.6, ratingCount: 208, tel: '07-5566778', address: '高雄市三民區大順二路 45 號', closingTime: '19:00', pickup: '今日 17:00–19:00', badge: '惜福袋', image: storeImg },
  { id: 4, name: '暖心咖啡站', type: '咖啡 · 甜點餘量', rating: 4.7, ratingCount: 174, tel: '07-8899001', address: '高雄市鼓山區美術東二路 12 號', closingTime: '22:00', pickup: '今日 20:30–22:00', badge: '甜點 4 折', image: storeImg },
  { id: 5, name: '海線鮮食舖', type: '熟食 · 即期便當', rating: 4.5, ratingCount: 143, tel: '07-1122334', address: '高雄市前鎮區中山三路 5 號', closingTime: '20:30', pickup: '今日 19:00–20:30', badge: '今日特惠', image: storeImg },
  { id: 6, name: '田心有機廚房', type: '有機 · 惜食餐盒', rating: 4.9, ratingCount: 389, tel: '07-4455667', address: '高雄市苓雅區四維三路 22 號', closingTime: '21:00', pickup: '今日 19:30–21:00', badge: '有機惜食', image: storeImg },
  { id: 7, name: '巷口熱炒惜食', type: '中式 · 餘量熱食', rating: 4.4, ratingCount: 97, tel: '07-3344556', address: '高雄市新興區六合路 30 號', closingTime: '22:30', pickup: '今日 21:00–22:30', badge: '熱食 6 折', image: storeImg },
  { id: 8, name: '果然新鮮果汁', type: '飲品 · 當日鮮榨', rating: 4.6, ratingCount: 221, tel: '07-6677889', address: '高雄市鹽埕區七賢三路 9 號', closingTime: '19:30', pickup: '今日 18:00–19:30', badge: '鮮榨出清', image: storeImg },
];

// 精選(首頁橫向)取前 5 家
const featuredStores = stores.slice(0, 5);

// 訂單(進行中 / 已完成)
const orders = [
  { id: 1, name: '惜食麵包盲盒', price: 59, originalPrice: 150, quantity: 2, store: '晨光烘焙坊', status: '準備中', image: mcImg },
  { id: 2, name: '蔬果惜福袋', price: 39, originalPrice: 99, quantity: 1, store: '日日蔬果舖', status: '可取餐', image: mcImg },
  { id: 3, name: '主廚今日便當', price: 65, originalPrice: 120, quantity: 2, store: '綠丘蔬食餐桌', status: '已完成', image: mcImg },
];

// 購物車
const cartItems = [
  { id: 1, name: '惜食麵包盲盒', price: 59, originalPrice: 150, quantity: 2, store: '晨光烘焙坊', image: mcImg },
  { id: 2, name: '手作甜點拼盤', price: 79, originalPrice: 160, quantity: 1, store: '暖心咖啡站', image: mcImg },
  { id: 3, name: '主廚今日便當', price: 65, originalPrice: 120, quantity: 2, store: '綠丘蔬食餐桌', image: mcImg },
];

// 通知
const notifications = [
  { id: 1, title: '餐點準備中', content: '您在「晨光烘焙坊」的惜食盲盒正在準備,約 15 分鐘後可取餐。', from: '晨光烘焙坊', date: '07/21', time: '19:30' },
  { id: 2, title: '可取餐通知', content: '「日日蔬果舖」的蔬果惜福袋已備妥,請於取餐時段內前往領取。', from: '日日蔬果舖', date: '07/21', time: '17:20' },
  { id: 3, title: '惜食成就解鎖', content: '本週您已拯救 6 份剩食,累積減碳約 4.2 公斤,感謝您的惜食行動!', from: '環飽 EcoBao', date: '07/20', time: '09:00' },
];

// 帳戶
const account = {
  id: 'ECO-DEMO-0001', // 展示用假帳號 ID
  name: '林小綠',
  email: 'demo.user@example.com',
  savedMeals: 42,
  co2Saved: '28.6 kg',
  image: require('../images/test.png'),
};

// 目前店家詳情(StorePage 用;含 score 別名對應舊欄位)
function getStoreById(id) {
  const store = stores.find((s) => s.id === id) || stores[0];
  return { ...store, score: store.ratingCount, goods: goods(`s${store.id}`) };
}

function getGoodsByStore(id) {
  const store = stores.find((s) => s.id === id) || stores[0];
  return goods(`s${store.id}`);
}

export {
  stores,
  featuredStores,
  goods,
  orders,
  cartItems,
  notifications,
  account,
  getStoreById,
  getGoodsByStore,
};

export default { stores, featuredStores, orders, cartItems, notifications, account, getStoreById, getGoodsByStore };
