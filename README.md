# 中歐旅行手冊｜2027 蜜月自由行

專為第一次中歐自由行旅客打造的 **多頁面互動式旅遊手冊**，以 **React 19 + Vite + Three.js + GSAP + 原生 RWD CSS** 製作，涵蓋奧地利、匈牙利、德國、捷克 22 天完整行程、交通班次與 Google Maps 導覽規劃。

## 四大獨立頁面（清楚好讀，非一頁式長網頁）

1. **旅程總覽（`#/`）**
   - 哈修塔特湖岸 WebGL 大氣動態 Hero 與 GSAP 視差。
   - **一眼看懂：9 段關鍵跨城交通班次時刻表** 與 **完整 22 天總覽矩陣**（一眼掌握日期、交通班次、訂票狀態與當晚住宿）。
   - **六段旅程章節卡片**（手機版支援水平觸控滑動）。
2. **地圖與座標（`#/map`）**
   - **Google 地圖景點導覽規劃（預設顯示）**：依序編號呈現當日動線（`01 → 02 → 03…`）、標示景點／飯店／交通／餐廳共 69 處精準 GPS 座標、提供站間交通提示、街道／衛星切換、單段路線預覽、新手防迷路提醒，以及一鍵「載入今日全線至 Google Maps」。
   - **Three.js 3D 地形路線地圖**：一鍵切換至 3D 阿爾卑斯起伏地形與 Natural Earth 國界，支援拖曳旋轉、GSAP 相機飛越與「播放全程導覽」。
3. **每日行程（`#/itinerary`）**
   - 頂部 22 天日期滑動列＋下拉跳轉＋鍵盤 `←` / `→` 切日。
   - 今日交通班次卡、逐時行程時間軸、5/4 慕尼黑交通試算與薩爾茲堡備案切換、5/5 與 5/6 哈修塔特天氣一鍵換日、渡船與機場抵達檢查（自動儲存至 `localStorage`）。
   - **側邊直接嵌入當日 Google Maps 導覽地圖** 與今晚住宿卡（含車站步行導航、一鍵複製地址、Booking.com 連結）。
4. **住宿與餐桌（`#/dossier`）**
   - 19 晚雙人房住宿總覽與預算估計（含免費取消標示與飯店座標定位），以及可依城市篩選的 14 間私房餐館。

## 本地開發與預覽

```bash
npm install
npm run dev
```

## 上傳至 GitHub 並啟用 GitHub Pages

本專案採 Hash 多頁面路由（`#/`、`#/map`、`#/itinerary`、`#/dossier`）與相對資源路徑（`vite.config.js` 的 `base: './'`），部署於 GitHub Pages 重新整理不會出現 404，並已內建 `.github/workflows/deploy.yml`：

```bash
git add .
git commit -m "feat: multi-page central europe 2027 guide with google maps tour & 3d atlas"
git remote add origin https://github.com/<你的帳號>/<你的倉庫名稱>.git
git push -u origin main
```

推送後在 GitHub Repository 的 **Settings → Pages → Source** 選擇 **GitHub Actions** 即可自動部署。
