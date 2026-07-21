# 環飽 EcoBǎo — 剩食訂購 App

> 讓即期與餘量美食被「拯救」而非被丟棄。環飽 EcoBǎo 是一款以永續飲食為核心的行動點餐 App,串連在地店家的惜食盲盒、惜福袋與即期便當,以優惠價媒合給願意惜食的消費者,同時量化每一次點餐所減少的碳排與剩食浪費。

本專案為一款以 Expo / React Native 打造的行動端作品集,展示完整的多分頁導覽架構、可重用元件庫,以及自訂的 **Eco-Fresh** 設計系統。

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
| 框架 / Runtime | **Expo SDK 49**、React Native、React 18 |
| 導覽 | **React Navigation 6**(Native Stack、Bottom Tabs、Drawer、Gesture Handler、Reanimated) |
| 圖示 | **react-native-vector-icons**(Ionicons,active 實心 / inactive 線框) |
| UI / 互動 | react-native-modal、react-native-modals、safe-area-context、react-native-screens |
| 設計系統 | 自訂 Eco-Fresh design tokens(色彩 / 間距 / 字級 / 陰影) |

> 資料層為純前端 mock,無任何後端連線,適合作為作品展示與 UI 走查。

---

## 主要畫面與功能

| 畫面 | 功能重點 |
| --- | --- |
| **首頁 HomePage** | 搜尋列、精選店家橫向輪播、推薦與店家清單入口 |
| **瀏覽 BrowsePage** | 依分類 / 條件探索所有惜食店家 |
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
npm run ios      # 開啟 iOS 模擬器
npm run android  # 開啟 Android 模擬器
npm run web      # 於瀏覽器執行
```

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
├── theme/                # Eco-Fresh design tokens
│   ├── colors.js
│   ├── spacing.js
│   ├── typography.js
│   └── index.js
├── data/
│   └── seed.js           # 前端 mock 資料(剩食主題)
├── images/               # 店家 / 商品圖
└── assets/               # App icon / splash
```

---

## 資料說明

本 App 所有內容——店家、惜食商品、訂單、購物車、通知與帳戶——皆來自 `data/seed.js` 的**前端 mock 資料**,純為展示用途,**無任何後端 API 或資料庫連線**。所有金額、折數、取餐時段、減碳數據皆為模擬情境,方便完整走查 UI 流程與設計系統。

---

## 畫面示意(占位說明)

> 以下為畫面示意描述,實際截圖可於 Expo Go 執行後補上。

- **首頁** — 頂部翠綠搜尋列,下方「今日精選惜食」店家橫向卡片(顯示折數 badge 與取餐時段),再往下為分類推薦與完整店家清單。
- **店家頁** — 店家封面圖與評分、營業 / 取餐時段資訊卡,惜食菜單以卡片列出原價刪除線與惜食價,點擊開啟商品詳情 Modal 加入購物車。
- **帳戶頁** — 個人頭像與名稱,醒目呈現「已拯救 42 份餐點 · 累積減碳 28.6 kg」的惜食成就,下方為帳戶設定選項。

---

<sub>環飽 EcoBǎo — 惜食,是最好吃的永續。</sub>
