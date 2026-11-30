# 👶 週歲抓周問答 ＆ 神預測互動派對系統

純前端靜態架構（HTML + Tailwind CSS + Firebase Realtime Database），可直接部署於 **GitHub Pages**，免自建後端伺服器。

## ✨ 系統特色
1. **雙軌身分機制**：
   - **主辦方 (`index.html` / `host.html`)**：使用 Google 帳號登入，可跨裝置儲存與載入活動備課設定。
   - **賓客手機端 (`guest.html`)**：背景自動匿名登入（Anonymous Auth），掃描 QR Code 輸入暱稱即可進場，支援斷線重連與防作弊隔離。
2. **抓周物品自由配置**：內建 16 項經典抓周道具一鍵勾選、自訂賠率，並支援新增自訂物品與 Emoji。
3. **線上試算表匯入題庫**：支援貼上公開的 Google Sheets 網址直接解析匯入，或上傳本機 `.csv` 檔案。
4. **雙階段派對流程**：前半場「寶寶冷知識速度搶答」累積積分，後半場「抓周神預測押寶」複選開獎結算。

---

## 🚀 GitHub Pages 部署步驟

### 1. 建立 Firebase 專案
1. 前往 [Firebase Console](https://console.firebase.google.com/) 建立新專案。
2. 進入 **Build > Authentication > Sign-in method**，同時啟用：
   - **Google**（供主辦方登入）
   - **Anonymous（匿名）**（供賓客免註冊進場）
3. 進入 **Build > Realtime Database** 建立資料庫，並將本專案的 `database.rules.json` 內容貼入「規則 (Rules)」發佈。
4. 進入 **專案設定 (Project Settings)** 新增「網頁應用程式 (Web App)」，複製 `firebaseConfig` 貼入 `js/firebase-config.js`。

### 2. 上傳至 GitHub 並開啟 GitHub Pages
1. 將本資料夾所有檔案上傳至你的 GitHub Repository。
2. 進入 Repo 的 **Settings > Pages**，Source 選擇 `Deploy from a branch` (`main` / `/root`) 並儲存。
3. 回到 Firebase Console 的 **Authentication > Settings > Authorized domains（已授權的網域）**，新增你的 GitHub Pages 網域（例如 `你的帳號.github.io`）。

---

## 📊 Google 線上試算表匯入格式
在 Google 試算表建立以下 7 個欄位（第一列為標題列），並將右上角「共用」權限設為 **「知道連結的任何人均可檢視」**：

| 題目 | 選項A | 選項B | 選項C | 選項D | 正解(A/B/C/D) | 秒數 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 寶寶出生體重？ | 2850g | 3120g | 3460g | 3780g | B | 15 |
