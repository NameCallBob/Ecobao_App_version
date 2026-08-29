# 環飽 EcoBǎo — 剩食訂購 App

> 讓即期與餘量美食被「拯救」而非被丟棄。環飽 EcoBǎo 是一款以永續飲食為核心的行動點餐 App,串連在地店家的惜食盲盒、惜福袋與即期便當,以優惠價媒合給願意惜食的消費者,同時量化每一次點餐所減少的碳排與剩食浪費。

本專案為一款以 Expo / React Native 打造的行動端作品集,展示完整的多分頁導覽架構、可重用元件庫,以及自訂的 **Eco-Fresh** 設計系統。

<p align="center">
  <img src="docs/screenshots/home.png" width="210" alt="首頁" />
  <img src="docs/screenshots/store.png" width="210" alt="店家頁" />
  <img src="docs/screenshots/cart.png" width="210" alt="購物車" />
</p>

<p align="center">
  <sub>前端 mock 資料 · 無後端 · <code>npm install && npm run web</code> 即可在瀏覽器完整走查</sub>
</p>

---

## 專案簡介

環飽 EcoBǎo 聚焦於「剩食 / 惜食」議題:餐飲店家在打烊前常有大量賣不完卻仍新鮮的餐點,若直接丟棄將造成食物浪費與碳排。本 App 將這些餐點包裝為**惜食盲盒、蔬果惜福袋、即期便當**等品項,以原價 4～6 折出售,並在通知與帳戶頁面呈現使用者「已拯救餐數」與「累積減碳量」,把永續行動轉化為可感知的成就。

核心體驗環節:

- **探索** — 首頁精選店家、分類瀏覽與搜尋。
- **選購** — 進入店家查看惜食菜單、商品詳情與優惠折數。
- **下單** — 加入購物車、送出訂單並追蹤取餐狀態。
- **回饋** — 通知取餐進度,帳戶頁匯總個人惜食影響力。

---

## 技術棧

| 類別 | 技術 |
| --- | --- |
| 框架 / Runtime | **Expo SDK 49**、React Native 0.72、React 18 |
| 導覽 | **React Navigation 6**(Stack + Bottom Tabs) |
| 圖示 | **@expo/vector-icons**(Ionicons,active 實心 / inactive 線框) |
| 手勢 / 版面 | react-native-gesture-handler(購物車左滑刪除)、safe-area-context、react-native-screens |
| Web | react-native-web + Metro(`npm run web` 可直接在瀏覽器跑同一份程式碼) |
| 設計系統 | 自訂 Eco-Fresh design tokens(色彩 / 間距 / 字級 / 陰影) |
| 測試 | **Jest**(91 個測試,涵蓋 `lib/` 純邏輯、mock 資料與 design tokens) |

> 資料層為純前端 mock,無任何後端連線、無任何 API 金鑰,適合作為作品展示與 UI 走查。

---

## 架構總覽

```
App.js  ─ Stack(店家 / 我的訂單)＋ Bottom Tabs(首頁 · 瀏覽 · 購物車 · 通知 · 我的)
   │
   ├── pages/        畫面層:只負責組版與狀態(useState / useEffect)
   ├── components/   元件層:ui/ 通用原子元件 + 各功能區塊元件
   ├── lib/          邏輯層:純函式(價格、購物車、訂單、搜尋),不 import React Native
   ├── data/seed.js  資料層:前端 mock,取代後端 API
   └── theme/        Eco-Fresh design tokens(colors / spacing / typography)
```

分層的用意:**畫面不算數學**。折數、金額、購物車增刪、訂單排序、搜尋篩選全部收斂到 `lib/`,
所以這些規則能在 Node 環境下被 Jest 直接測試,不需要啟動模擬器或渲染任何元件。

---

## 主要畫面與功能

| 畫面 | 功能重點 |
| --- | --- |
| **首頁 HomePage** | 搜尋列、精選店家橫向輪播、推薦與店家清單入口 |
| **瀏覽 BrowsePage** | 兩欄店家格,搜尋框即時篩選店名 / 分類 / 優惠標籤,查無結果顯示空狀態 |
| **店家 StorePage** | 店家資訊、評分、取餐時段、惜食菜單、商品詳情 Modal、加入購物車 |
| **購物車 CartPage** | 品項列表、數量增減、金額小計與結帳入口 |
| **訂單 OrderPages** | 進行中 / 已完成訂單,狀態追蹤(準備中 / 可取餐 / 已完成) |
| **通知 NotifyPage** | 取餐進度、可取餐提醒、惜食成就解鎖通知 |
| **帳戶 AccountPage** | 個人資料、已拯救餐數、累積減碳量與帳戶設定 |

導覽結構:底部 5 分頁(首頁 · 瀏覽 · 購物車 · 通知 · 我的)＋ Stack 疊層(店家、我的訂單)。

---

## Eco-Fresh 設計系統摘要

一套清新、永續、Biophilic 風格的 design tokens,集中於 `theme/`,並與 web 前端保持一致。

- **色彩** — 主色翠綠(`#059669`)搭配森林深綠導覽底、暖橙優惠點綴,以及柔和中性背景(`#F5F9F4`)。內含語意色鍵(primary / accent / success / warning / danger / surface…)與預留 dark 色票。
- **字級** — 語意化 scale(caption 12 → h1 30),對應行高與字重,由 `AppText` 直接套用 variant。
- **間距** — 4 / 8 基準系統、圓角 scale(sm → full)、四段柔和陰影(soft / card / lift),最小命中區 ≥ 44。
- **元件庫** — `components/ui/` 提供 AppText、AppButton、Badge、Card、Chip、PriceTag、RatingBadge、CartRow、SectionHeading、EmptyState、ScreenContainer、Divider 等可重用元件,確保全 App 視覺一致。

---

## 如何啟動

需求:Node.js(LTS)、npm、手機安裝 **Expo Go**。

```bash
# 1. 安裝相依套件
npm install

# 2. 啟動開發伺服器
npx expo start
```

啟動後,以手機的 **Expo Go** App 掃描終端機 / 瀏覽器顯示的 QR code 即可執行。或使用:

```bash
npm run web      # 於瀏覽器執行(不需模擬器,最快看到成品)
npm run ios      # 開啟 iOS 模擬器
npm run android  # 開啟 Android 模擬器
```

需要一份可直接部署的靜態網頁時:

```bash
npm run export:web   # 產出 dist/(Metro web bundle)
npm run serve:web    # 以本機靜態伺服器預覽 dist/
```

---

## 如何跑測試

```bash
npm test          # 執行全部測試
npm run test:watch
```

實測結果:**7 個測試檔、91 個測試全數通過**(Jest 29,約 1 秒)。

測試覆蓋的是真正會算錯的地方,而不是湊數的 `expect(true)`:

| 測試檔 | 內容 |
| --- | --- |
| `__tests__/pricing.test.js` | 台式折數換算(59/150 → 3.9 折)、省下金額 / 百分比、無折扣與髒資料的邊界 |
| `__tests__/cart.test.js` | 加入同商品累加、數量夾在 1–99、數量歸零等同移除、小計 / 件數 / 累計省下金額、依店家分組、不可變更新 |
| `__tests__/orders.test.js` | 訂單狀態分類、可取餐優先的穩定排序、單筆金額、已完成餐數統計 |
| `__tests__/search.test.js` | 店名 / 分類 / 標籤搜尋、大小寫與空白處理、查無結果 |
| `__tests__/seed.test.js` | mock 資料完整性:id 不重複、評分範圍、每項商品都有可顯示的折數、帳戶為假資料 |
| `__tests__/theme.test.js` | design tokens 一致性:間距為 4 的倍數、字級遞增、行高 ≥ 字級、命中區 ≥ 44、route 名稱唯一 |
| `__tests__/icons.test.js` | 掃描原始碼的 Ionicons 名稱是否真的存在(打錯字時畫面只會出現「?」方框,不會 build 失敗) |

---

## 專案結構

```
app/
├── App.js                # 進入點:Stack + Bottom Tabs 導覽組裝
├── app.json              # Expo 設定
├── navigation/
│   └── routes.js         # route name 常數集中管理
├── pages/                # 各分頁畫面
│   ├── HomePage.js
│   ├── BrowsePage.js
│   ├── StorePage.js
│   ├── NotifyPage.js
│   ├── AccountPage.js
│   ├── OrderPages.js
│   └── cart/CartPage.js
├── components/
│   ├── ui/               # 通用元件庫(AppText / Button / Card…)
│   ├── home/             # 首頁區塊(Search / Recommand / StoreList)
│   ├── storeGoods/       # 店家菜單 / 商品 Modal
│   └── account/          # 帳戶項目
├── lib/                  # 純邏輯(可單元測試,無 React Native 相依)
│   ├── pricing.js        # 折數 / 省下金額 / 金額格式化
│   ├── cart.js           # 購物車增刪改、小計、惜食節省金額
│   ├── orders.js         # 訂單狀態分類與排序
│   └── search.js         # 店家 / 商品搜尋篩選
├── theme/                # Eco-Fresh design tokens
│   ├── colors.js
│   ├── spacing.js
│   ├── typography.js
│   └── index.js
├── data/
│   └── seed.js           # 前端 mock 資料(剩食主題)
├── __tests__/            # Jest 測試(91 個)
├── docs/screenshots/     # README 使用的實機截圖
├── images/               # 店家 / 商品圖
└── assets/               # App icon / splash
```

---

## 資料說明

本 App 所有內容——店家、惜食商品、訂單、購物車、通知與帳戶——皆來自 `data/seed.js` 的**前端 mock 資料**,純為展示用途,**無任何後端 API 或資料庫連線**。所有金額、折數、取餐時段、減碳數據皆為模擬情境,方便完整走查 UI 流程與設計系統。

---

## 畫面截圖

以下截圖皆由本專案的 web build(`npm run export:web`)實際執行後擷取,非設計稿。

| 首頁 | 店家頁 | 瀏覽 |
| --- | --- | --- |
| <img src="docs/screenshots/home.png" width="240" alt="首頁:搜尋列、精選惜食店家橫向卡片、附近店家清單" /> | <img src="docs/screenshots/store.png" width="240" alt="店家頁:封面、評分、取餐時段、惜食菜單與折數" /> | <img src="docs/screenshots/browse.png" width="240" alt="瀏覽頁:惜食店家兩欄格與搜尋" /> |

| 購物車 | 通知 | 帳戶 |
| --- | --- | --- |
| <img src="docs/screenshots/cart.png" width="240" alt="購物車:品項列、左滑刪除、合計與已省金額" /> | <img src="docs/screenshots/notify.png" width="240" alt="通知頁:取餐進度與惜食成就通知" /> | <img src="docs/screenshots/account.png" width="240" alt="帳戶頁:拯救餐數與累積減碳" /> |

想自己跑一次:`npm install && npm run web`,瀏覽器就會開啟同一份 App(不需模擬器、不需後端)。

---

## 授權

本專案為個人作品集展示用途,目前尚未附上授權條款(no LICENSE file)。
如需引用或再利用,請先聯繫作者。

---

<sub>環飽 EcoBǎo — 惜食,是最好吃的永續。</sub>
