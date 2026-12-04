# 星塵回憶聖誕樹 — GitHub Pages 版 V1.2

保留五種風格，預設 CINEMATIC_FANTASY。不需要 PHP、XAMPP 或 Node.js。

## 網頁上傳及部署（不需要 CMD）
1. 在 GitHub 建立 Public repository，例如 stardust-christmas。
2. 解壓縮 ZIP，進入解壓縮後的資料夾，將 index.html、app.js、styles.js、build_pages.py、photos 資料夾上傳至 repository 根目錄（Add file → Upload files → Commit changes）。
3. 確認 .github/workflows/pages.yml 存在。如果網頁上傳漏掉隱藏資料夾，選 Add file → Create new file，檔名填 `.github/workflows/pages.yml`，將 ZIP 裡同名檔案的內容貼入並 Commit changes。
4. Settings → Pages → Build and deployment → Source 選 GitHub Actions（不是 Deploy from a branch）。
5. Actions → Deploy Stardust Christmas → Run workflow → main → Run workflow。首次 push 若尚未設定 Pages 可能失敗，設定後重新執行即可。
6. 成功後 Settings → Pages → Visit site。網址通常是 https://帳號.github.io/專案名稱/。

## 新增照片
進入 repository 的 photos 資料夾，Add file → Upload files → Commit changes（main）。支援 JPG、JPEG、PNG、WEBP、GIF、AVIF（瀏覽器需支援）。保留原始檔名，包括中文與空格。只掃描 photos 根層，不掃描子資料夾。每次 main 更新自動建置 _site/photos/manifest.json 並部署，原始 repository 的 manifest.json 不會被修改。不需手動維護 JSON。刪除照片也會重新部署。

## 本機測試（選用）
`py build_pages.py`，再執行 `py -m http.server 8080 --bind 127.0.0.1 --directory _site`，開啟 http://127.0.0.1:8080。

## 注意
公開網站和公開 repository 的照片、原始碼均可存取；不要上傳私人或未授權照片。刪除檔案不代表 Git 歷史中的內容消失。Three.js 和字體仍使用外部 CDN。保留開發風格選擇器，可於 styles.js 關閉 SHOW_STYLE_SELECTOR。原版渲染、碰撞、效能與材質限制仍存在，尚未進行 GPU 或 GitHub 實際部署測試。

## V1.2 光效校正
CINEMATIC_FANTASY、CRYSTAL_WINTER、DREAMY_PINK 降低 Bloom、提高亮度門檻，並獨立控制粒子 Shader 亮度、光帶、雪、星空、愛心及照片邊光。其餘兩種風格保持原參數。照片材質仍不使用 Bloom 或 Tone Mapping。未進行實際 GPU 畫面驗收。
