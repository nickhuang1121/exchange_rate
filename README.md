# Exchange Rate

一個以 Vue 製作的外幣匯率查詢與換匯試算小工具，整理多家銀行的現金匯率，並提供快速比較與換算介面。(匯率爬蟲已停止運作，目前匯率為Demo示範)

## Demo

https://nickhuang1121.github.io/exchange_rate/

## Features

- 外幣現金匯率首頁卡片瀏覽
- 台幣換外幣即時試算
- 單一幣別詳情彈跳視窗
- 各銀行匯率差異視覺化比較
- 最划算銀行提示
- 桌機與手機版版面優化

## Tech Stack

- Vue 3
- Vuex 4
- Firebase Firestore
- GitHub Actions
- GitHub Pages

## Data Source

專案啟動時會先使用本機預設資料渲染畫面，再嘗試從 Firebase Firestore 讀取最新匯率資料。

目前前端只做讀取，不包含寫入 Firebase。

